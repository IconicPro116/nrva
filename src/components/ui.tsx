"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/products";
import { Icon } from "@/components/icons";

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80";

export function ProductImage({ src, alt, className = "", priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  const [currentSrc, setCurrentSrc] = useState(src);
  useEffect(() => setCurrentSrc(src), [src]);
  return <img src={currentSrc} alt={alt} className={className} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} width={900} height={1125} onError={() => setCurrentSrc(FALLBACK_IMAGE)} />;
}

export function Price({ product, className = "" }: { product: Product; className?: string }) {
  return <span className={`price-line ${className}`}><span>{formatPrice(product.price)}</span>{product.compareAt ? <><del>{formatPrice(product.compareAt)}</del><span className="sale-note">-{Math.round((1 - product.price / product.compareAt) * 100)}%</span></> : null}</span>;
}

export function Dialog({ open, onClose, title, children, className = "" }: { open: boolean; onClose: () => void; title: string; children: ReactNode; className?: string }) {
  const panelRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      const first = panelRef.current?.querySelector<HTMLElement>("button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex='-1'])");
      (first ?? panelRef.current)?.focus();
    }, 0);
    const keyHandler = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") { closeRef.current(); return; }
      if (event.key !== "Tab") return;
      const elements = Array.from(panelRef.current?.querySelectorAll<HTMLElement>("button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex='-1'])") ?? []).filter((element) => element.getAttribute("aria-hidden") !== "true");
      if (!elements.length) { event.preventDefault(); panelRef.current?.focus(); return; }
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || document.activeElement === panelRef.current)) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", keyHandler);
    return () => { window.clearTimeout(focusTimer); window.removeEventListener("keydown", keyHandler); document.body.style.overflow = previousOverflow; if (previouslyFocused?.isConnected) previouslyFocused.focus(); };
  }, [open]);
  if (!open) return null;
  return <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeRef.current(); }}><section ref={panelRef} tabIndex={-1} className={`dialog-panel ${className}`} role="dialog" aria-modal="true" aria-label={title}><div className="dialog-heading"><h2>{title}</h2><button className="icon-button" type="button" onClick={onClose} aria-label="Close dialog"><Icon name="close" /></button></div>{children}</section></div>;
}

export function ProductQuickView({ product, onClose }: { product: Product; onClose: () => void }) {
  const [size, setSize] = useState("");
  const [colour, setColour] = useState(product.colours[0]?.name ?? "");
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useStore();
  const unavailable = product.stock < 1;
  return <Dialog open onClose={onClose} title="A closer look" className="quick-view-dialog">
    <div className="quick-view-layout">
      <Link href={`/products/${product.slug}`} onClick={onClose} className="quick-view-image"><ProductImage src={product.images[0]} alt={`${product.name}, front view`} /></Link>
      <div className="quick-view-info">
        <p className="eyebrow">{product.category} · {product.audience}</p><Link href={`/products/${product.slug}`} onClick={onClose} className="quick-view-name">{product.name}</Link><Price product={product} />
        <p className="quick-view-description">{product.description}</p>
        <fieldset className="variant-fieldset"><legend>Colour <span>— {colour}</span></legend><div className="swatch-row">{product.colours.map((item) => <button key={item.name} type="button" aria-label={`Select ${item.name}`} aria-pressed={colour === item.name} title={item.name} className={`colour-swatch ${colour === item.name ? "selected" : ""}`} style={{ "--swatch": item.hex } as CSSProperties} onClick={() => setColour(item.name)} />)}</div></fieldset>
        <fieldset className="variant-fieldset"><legend>Size <span>— {size || "Select a size"}</span></legend><div className="size-row">{product.sizes.map((item) => <button key={item} type="button" aria-pressed={size === item} className={`size-chip ${size === item ? "selected" : ""}`} onClick={() => setSize(item)}>{item}</button>)}</div></fieldset>
        <div className="quick-view-actions"><div className="quantity-control" aria-label="Quantity"><button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Icon name="minus" size={15} /></button><span>{quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => Math.min(Math.max(1, product.stock), value + 1))}><Icon name="plus" size={15} /></button></div><button type="button" className="button button-dark" disabled={!size || unavailable} onClick={() => { if (size && addToCart(product.id, size, colour, quantity)) onClose(); }}>{unavailable ? "Currently unavailable" : "Add to bag"}</button></div>
        <p className="micro-note">{unavailable ? "This sample item is currently out of stock." : `${product.stock} available in this demo catalogue.`} <Link href={`/products/${product.slug}`} onClick={onClose}>View product details <Icon name="arrow-right" size={14} /></Link></p>
        {size === "" && !unavailable ? <p className="inline-hint">Choose a size to add this item to your bag.</p> : null}
        <Link href={`/products/${product.slug}`} onClick={onClose} className="text-button quick-view-toast">Fit and care details <Icon name="arrow-up-right" size={14} /></Link>
      </div>
    </div>
  </Dialog>;
}

export function ProductCard({ product }: { product: Product }) {
  const [quickView, setQuickView] = useState(false);
  const { wishlist, toggleWishlist, showToast } = useStore();
  const saved = wishlist.includes(product.id);
  return <article className="product-card">
    <div className="product-card-media">
      <Link href={`/products/${product.slug}`} className="product-image-link" aria-label={`View ${product.name}`}><ProductImage src={product.images[0]} alt={`${product.name} in ${product.colours[0]?.name ?? "a neutral colour"}`} /></Link>
      {product.isNew ? <span className="product-label">New arrival</span> : product.compareAt ? <span className="product-label product-label-sale">Considered price</span> : null}
      <button type="button" className={`product-wishlist ${saved ? "is-saved" : ""}`} aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`} aria-pressed={saved} onClick={() => { toggleWishlist(product.id); showToast(saved ? "Removed from your saved pieces" : "Saved to your wishlist"); }}><Icon name="heart" size={18} /></button>
      <button type="button" className="quick-view-trigger" onClick={() => setQuickView(true)}><span>Quick view</span><Icon name="arrow-up-right" size={15} /></button>
    </div>
    <div className="product-card-copy"><div className="product-card-title-row"><Link href={`/products/${product.slug}`} className="product-name">{product.name}</Link><Price product={product} /></div><p className="product-card-meta">{product.category} <span>·</span> {product.colours.length} colours</p><div className="product-card-bottom"><span className="rating-line" aria-label={`Illustrative rating ${product.rating.toFixed(1)} out of 5`}><Icon name="star" size={13} /> {product.rating.toFixed(1)} <span>({product.reviewCount} demo reviews)</span></span><button type="button" className="card-add-button" onClick={() => setQuickView(true)} disabled={product.stock < 1}>{product.stock < 1 ? "Out of stock" : "Choose options"}</button></div></div>
    {quickView ? <ProductQuickView product={product} onClose={() => setQuickView(false)} /> : null}
  </article>;
}

export function ProductGrid({ items, emptyTitle = "Nothing here just yet", emptyText = "Try another edit, or explore the full collection.", onReset }: { items: Product[]; emptyTitle?: string; emptyText?: string; onReset?: () => void }) {
  if (!items.length) return <div className="empty-state"><span className="empty-icon"><Icon name="search" size={23} /></span><h3>{emptyTitle}</h3><p>{emptyText}</p>{onReset ? <button type="button" onClick={onReset} className="button button-outline">Clear filters</button> : <Link className="text-button" href="/shop">Explore all pieces <Icon name="arrow-right" size={15} /></Link>}</div>;
  return <div className="product-grid">{items.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}

export function ToastMessage() {
  const { toast } = useStore();
  return <div className={`toast-message ${toast ? "toast-visible" : ""}`} role="status" aria-live="polite"><Icon name="check-circle" size={18} />{toast}</div>;
}
