"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { couponDiscount, shippingFor } from "@/lib/format";
import { productById, type Product } from "@/lib/products";

export type CartItem = { productId: string; size: string; colour: string; quantity: number };
export type CustomerDetails = { fullName: string; email: string; mobile: string };
export type ShippingAddress = { flat: string; street: string; landmark: string; city: string; state: string; pin: string; country: string };
export type OrderLine = { productId: string; name: string; slug: string; image: string; size: string; colour: string; sku: string; price: number; quantity: number };
export type DemoOrder = {
  id: string;
  createdAt: string;
  customer: CustomerDetails;
  address: ShippingAddress;
  delivery: "standard" | "express";
  paymentMethod: string;
  paymentNotice: string;
  items: OrderLine[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
};

type StoreContextValue = {
  cart: CartItem[];
  wishlist: string[];
  orders: DemoOrder[];
  recentlyViewed: string[];
  appliedCoupon: string;
  hydrated: boolean;
  cartCount: number;
  subtotal: number;
  discount: number;
  toast: string;
  showToast: (message: string) => void;
  addToCart: (productId: string, size: string, colour: string, quantity?: number) => boolean;
  updateQuantity: (productId: string, size: string, colour: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string, colour: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  moveWishlistToCart: (productId: string, size: string, colour: string) => boolean;
  recordRecentlyViewed: (productId: string) => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  createOrder: (input: { customer: CustomerDetails; address: ShippingAddress; delivery: "standard" | "express"; paymentMethod: string }) => DemoOrder | null;
  productForLine: (item: CartItem) => Product | undefined;
};

const StoreContext = createContext<StoreContextValue | null>(null);
const STORAGE_KEY = "norva-store-v1";

export const cartLineKey = (productId: string, size: string, colour: string) => `${productId}::${size}::${colour}`;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const state = JSON.parse(saved) as Partial<{ cart: CartItem[]; wishlist: string[]; orders: DemoOrder[]; recentlyViewed: string[]; appliedCoupon: string }>;
        if (Array.isArray(state.cart)) setCart(state.cart);
        if (Array.isArray(state.wishlist)) setWishlist(state.wishlist);
        if (Array.isArray(state.orders)) setOrders(state.orders);
        if (Array.isArray(state.recentlyViewed)) setRecentlyViewed(state.recentlyViewed);
        if (typeof state.appliedCoupon === "string") setAppliedCoupon(state.appliedCoupon);
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, wishlist, orders, recentlyViewed, appliedCoupon }));
  }, [cart, wishlist, orders, recentlyViewed, appliedCoupon, hydrated]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast((current) => current === message ? "" : current), 2800);
  }, []);

  const addToCart = useCallback((productId: string, size: string, colour: string, quantity = 1) => {
    const product = productById(productId);
    if (!product || product.stock < 1 || !size || !colour) return false;
    const existing = cart.find((item) => item.productId === productId && item.size === size && item.colour === colour);
    const nextQuantity = (existing?.quantity ?? 0) + Math.max(1, quantity);
    if (nextQuantity > product.stock) {
      showToast(`Only ${product.stock} available in this demo variant.`);
      return false;
    }
    setCart((current) => {
      const match = current.find((item) => item.productId === productId && item.size === size && item.colour === colour);
      if (match) return current.map((item) => item === match ? { ...item, quantity: item.quantity + Math.max(1, quantity) } : item);
      return [...current, { productId, size, colour, quantity: Math.max(1, quantity) }];
    });
    showToast(`${product.name} added to your bag`);
    return true;
  }, [cart, showToast]);

  const updateQuantity = useCallback((productId: string, size: string, colour: string, quantity: number) => {
    const product = productById(productId);
    if (!product) return;
    const nextQuantity = Math.min(product.stock || 1, Math.max(1, Math.floor(quantity) || 1));
    setCart((current) => current.map((item) => item.productId === productId && item.size === size && item.colour === colour ? { ...item, quantity: nextQuantity } : item));
  }, []);

  const removeFromCart = useCallback((productId: string, size: string, colour: string) => {
    setCart((current) => current.filter((item) => !(item.productId === productId && item.size === size && item.colour === colour)));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);
  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((current) => current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId]);
  }, []);
  const removeFromWishlist = useCallback((productId: string) => setWishlist((current) => current.filter((id) => id !== productId)), []);
  const moveWishlistToCart = useCallback((productId: string, size: string, colour: string) => {
    const added = addToCart(productId, size, colour);
    if (added) removeFromWishlist(productId);
    return added;
  }, [addToCart, removeFromWishlist]);
  const recordRecentlyViewed = useCallback((productId: string) => setRecentlyViewed((current) => [productId, ...current.filter((id) => id !== productId)].slice(0, 8)), []);

  const subtotal = useMemo(() => cart.reduce((total, item) => total + (productById(item.productId)?.price ?? 0) * item.quantity, 0), [cart]);
  const discount = useMemo(() => couponDiscount(appliedCoupon, subtotal), [appliedCoupon, subtotal]);
  const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart]);

  const applyCoupon = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase();
    if (!normalized) return { ok: false, message: "Enter a demo code to apply." };
    if (appliedCoupon) return { ok: false, message: "Remove your current code before applying another." };
    if (!subtotal) return { ok: false, message: "Add an item to your bag before applying a code." };
    if (!couponDiscount(normalized, subtotal)) return { ok: false, message: "That demo code isn’t recognised. Try NORVA10 or WELCOME15." };
    setAppliedCoupon(normalized);
    return { ok: true, message: `${normalized} applied to this demo order.` };
  }, [appliedCoupon, subtotal]);
  const removeCoupon = useCallback(() => setAppliedCoupon(""), []);

  const createOrder = useCallback((input: { customer: CustomerDetails; address: ShippingAddress; delivery: "standard" | "express"; paymentMethod: string }) => {
    if (!cart.length) return null;
    const lines: OrderLine[] = cart.flatMap((item) => {
      const product = productById(item.productId);
      return product ? [{ productId: product.id, name: product.name, slug: product.slug, image: product.images[0], size: item.size, colour: item.colour, sku: product.sku, price: product.price, quantity: item.quantity }] : [];
    });
    const orderSubtotal = lines.reduce((total, item) => total + item.price * item.quantity, 0);
    const orderDiscount = couponDiscount(appliedCoupon, orderSubtotal);
    const orderShipping = shippingFor(orderSubtotal, input.delivery);
    const order: DemoOrder = {
      id: `NVR-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      ...input,
      paymentNotice: input.paymentMethod === "Cash on Delivery" ? "Cash on delivery selected for this simulated order. No real order was placed." : `${input.paymentMethod} selected in demonstration mode. No payment was processed.`,
      items: lines,
      subtotal: orderSubtotal,
      discount: orderDiscount,
      shipping: orderShipping,
      total: Math.max(0, orderSubtotal - orderDiscount + orderShipping),
    };
    setOrders((current) => [order, ...current]);
    setCart([]);
    setAppliedCoupon("");
    return order;
  }, [appliedCoupon, cart]);

  const value = useMemo<StoreContextValue>(() => ({
    cart, wishlist, orders, recentlyViewed, appliedCoupon, hydrated, cartCount, subtotal, discount, toast, showToast,
    addToCart, updateQuantity, removeFromCart, clearCart, toggleWishlist, removeFromWishlist, moveWishlistToCart,
    recordRecentlyViewed, applyCoupon, removeCoupon, createOrder,
    productForLine: (item) => productById(item.productId),
  }), [cart, wishlist, orders, recentlyViewed, appliedCoupon, hydrated, cartCount, subtotal, discount, toast, showToast, addToCart, updateQuantity, removeFromCart, clearCart, toggleWishlist, removeFromWishlist, moveWishlistToCart, recordRecentlyViewed, applyCoupon, removeCoupon, createOrder]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}
