export const formatPrice = (paise: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: paise % 100 === 0 ? 0 : 2 }).format(paise / 100);
export const SHIPPING_THRESHOLD = 249900;
export const STANDARD_SHIPPING = 9900;
export const EXPRESS_SHIPPING = 19900;

export function shippingFor(subtotal: number, method: "standard" | "express" = "standard") {
  if (method === "express") return EXPRESS_SHIPPING;
  return subtotal >= SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING;
}

export function couponDiscount(code: string, subtotal: number) {
  const normalized = code.trim().toUpperCase();
  const rate = normalized === "NORVA10" ? 10 : normalized === "WELCOME15" ? 15 : 0;
  return rate ? Math.floor((subtotal * rate) / 100) : 0;
}

export const formatDate = (date: string) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(date));
