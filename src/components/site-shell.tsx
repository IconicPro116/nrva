"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { products, productCategories, searchProducts, type Product } from "@/lib/products";
import { useStore } from "@/lib/store";
import { Icon } from "@/components/icons";
import { ProductImage, ToastMessage } from "@/components/ui";

const shopUrl = (category?: string) => category ? `/shop?category=${encodeURIComponent(category)}` : "/shop";

function SearchExperience({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const suggestions = useMemo(() => query.trim() ? searchProducts(query).slice(0, 5) : products.filter((product) => product.isNew).slice(0, 4), [query]);
  useEffect(() => { if (open) { setQuery(""); setActive(0); window.setTimeout(() => inputRef.current?.focus(), 40); } }, [open]);
  useEffect(() => { setActive(0); }, [query]);
  if (!open) return null;
  const goToSearch = (value = query) => { onClose(); router.push(`/search?q=${encodeURIComponent(value.trim())}`); };
  const handleKey = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") { event.preventDefault(); setActive((value) => Math.min(value + 1, suggestions.length - 1)); }
    if (event.key === "ArrowUp") { event.preventDefault(); setActive((value) => Math.max(0, value - 1)); }
    if (event.key === "Enter") { event.preventDefault(); const item = suggestions[active]; if (item && query.trim()) { onClose(); router.push(`/products/${item.slug}`); } else goToSearch(); }
    if (event.key === "Escape") onClose();
  };
  return <div className="search-overlay" onKeyDown={(event) => { if (event.key === "Escape") onClose(); }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section className="search-panel" role="dialog" aria-modal="true" aria-label="Search NØRVA"><div className="search-panel-top"><span className="eyebrow">Find your everyday</span><button type="button" className="icon-button" onClick={onClose} aria-label="Close search"><Icon name="close" /></button></div><form className="search-form" onSubmit={(event: FormEvent) => { event.preventDefault(); goToSearch(); }}><Icon name="search" size={22} /><input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={handleKey} placeholder="Search pieces, categories, colours…" aria-label="Search products" /><button type="button" onClick={() => setQuery("")} className="search-clear" aria-label="Clear search">{query ? <Icon name="close" size={16} /> : null}</button><button type="submit" className="button button-dark search-submit">Search</button></form><div className="search-suggestions"><div className="search-suggestions-heading"><span>{query ? `${searchProducts(query).length} matching pieces` : "A few new favourites"}</span>{query ? <button type="button" className="text-button" onClick={() => goToSearch()}>View all results <Icon name="arrow-right" size={14} /></button> : null}</div>{suggestions.length ? suggestions.map((product: Product, index) => <Link key={product.id} className={`search-suggestion ${index === active ? "suggestion-active" : ""}`} href={`/products/${product.slug}`} onClick={onClose} onMouseEnter={() => setActive(index)}><ProductImage src={product.images[0]} alt="" /><span><strong>{product.name}</strong><small>{product.category} · {product.colours.length} colours</small></span><Icon name="arrow-up-right" size={16} /></Link>) : <p className="search-no-results">No pieces found. Try “tee”, “shirt” or “everyday”.</p>}</div></section></div>;
}

function NavigationLinks({ close }: { close: () => void }) {
  return <><Link href="/shop?new=true" onClick={close}>New arrivals</Link><Link href={shopUrl("Clothing")} onClick={close}>Clothing</Link><Link href="/shop?collection=The%20Everyday%20Edit" onClick={close}>Essentials</Link><Link href={shopUrl("Accessories")} onClick={close}>Accessories</Link><Link href="/#collection" onClick={close}>Collections</Link></>;
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const { cartCount, wishlist, hydrated } = useStore();
  const router = useRouter();
  useEffect(() => { setMobileOpen(false); setCategoryOpen(false); }, [router]);
  useEffect(() => { const handle = (event: KeyboardEvent) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setSearchOpen(true); } }; window.addEventListener("keydown", handle); return () => window.removeEventListener("keydown", handle); }, []);
  const closeMobile = () => setMobileOpen(false);
  return <>
    <header className="site-header">
      <div className="announcement"><span>Complimentary standard shipping on orders above ₹2,499</span><span className="announcement-side">A considered way to get dressed <span aria-hidden="true">✳</span></span></div>
      <div className="nav-wrap">
        <div className="nav-main">
          <button type="button" className="mobile-menu-toggle icon-button" onClick={() => setMobileOpen((value) => !value)} aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen}><Icon name={mobileOpen ? "close" : "menu"} size={22} /></button>
          <Link href="/" className="brand-logo" aria-label="NØRVA home">NØRVA<span className="brand-mark">®</span></Link>
          <nav className="desktop-nav" aria-label="Main navigation"><Link href="/shop?new=true">New arrivals</Link><div className="nav-dropdown-wrap"><button type="button" className="nav-dropdown-button" aria-expanded={categoryOpen} onClick={() => setCategoryOpen((value) => !value)}>Clothing <Icon name="chevron-down" size={13} /></button>{categoryOpen ? <div className="nav-dropdown"><span className="eyebrow">Shop by edit</span>{["T-Shirts", "Shirts", "Trousers", "Hoodies", "Outerwear"].map((category) => <Link key={category} href={shopUrl(category)} onClick={() => setCategoryOpen(false)}>{category}<Icon name="arrow-up-right" size={14} /></Link>)}<Link href="/shop?department=Women" onClick={() => setCategoryOpen(false)}>Women’s clothing<Icon name="arrow-up-right" size={14} /></Link><Link href="/shop?department=Men" onClick={() => setCategoryOpen(false)}>Men’s clothing<Icon name="arrow-up-right" size={14} /></Link></div> : null}{categoryOpen ? <button type="button" className="dropdown-dismiss" onClick={() => setCategoryOpen(false)} aria-label="Close clothing menu" /> : null}</div><Link href="/shop?collection=The%20Everyday%20Edit">Essentials</Link><Link href={shopUrl("Accessories")}>Accessories</Link><Link href="/#collection">Collections</Link></nav>
          <div className="nav-actions"><button type="button" className="icon-button nav-search" aria-label="Search products" onClick={() => setSearchOpen(true)}><Icon name="search" /></button><Link href="/account" className="icon-button nav-account" aria-label="Demo account"><Icon name="user" /></Link><Link href="/wishlist" className="icon-button nav-wishlist" aria-label={`Wishlist, ${wishlist.length} saved items`}><Icon name="heart" />{hydrated && wishlist.length > 0 ? <span className="nav-count">{wishlist.length}</span> : null}</Link><Link href="/cart" className="icon-button nav-bag" aria-label={`Shopping bag, ${cartCount} items`}><Icon name="bag" />{hydrated && cartCount > 0 ? <span className="nav-count nav-count-dark">{cartCount}</span> : null}</Link></div>
        </div>
        {mobileOpen ? <nav className="mobile-nav" aria-label="Mobile navigation"><NavigationLinks close={closeMobile} /><div className="mobile-nav-categories"><span className="eyebrow">Shop categories</span>{productCategories.map((category) => <Link key={category} href={shopUrl(category)} onClick={closeMobile}>{category}<Icon name="arrow-right" size={15} /></Link>)}</div><Link href="/about" onClick={closeMobile}>Our story</Link><Link href="/contact" onClick={closeMobile}>Contact</Link></nav> : null}
      </div>
    </header>
    <main>{children}</main>
    <Footer />
    <ToastMessage />
    <SearchExperience open={searchOpen} onClose={() => setSearchOpen(false)} />
  </>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="footer-top"><div className="footer-brand"><Link href="/" className="brand-logo footer-logo">NØRVA<span className="brand-mark">®</span></Link><p>Thoughtful pieces for the way you live. Designed for everyday. Defined by you.</p><Link className="footer-email" href="/contact"><Icon name="mail" size={15} /> Get in touch</Link><a className="social-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="instagram" size={17} /></a></div>
      <div className="footer-column"><h3>Explore</h3><Link href="/shop?new=true">New arrivals</Link><Link href="/shop">Shop all</Link><Link href="/shop?collection=The%20Everyday%20Edit">The Everyday Edit</Link><Link href="/wishlist">Saved pieces</Link><Link href="/about">Our approach</Link></div>
      <div className="footer-column"><h3>Here to help</h3><Link href="/contact">Contact us</Link><Link href="/faq">Frequently asked questions</Link><Link href="/shipping-returns">Shipping & returns</Link><Link href="/account/orders">Order history</Link><Link href="/account">Demo account</Link></div>
      <div className="footer-column"><h3>The details</h3><Link href="/privacy">Privacy notice</Link><Link href="/terms">Terms of use</Link><Link href="/shipping-returns#returns">Returns information</Link><Link href="/contact">Send a demo enquiry</Link><a href="/#newsletter">Newsletter</a></div></div>
    <div className="footer-note"><p>Independent fashion concept · portfolio demonstration · no commercial orders are placed.</p><p>© {new Date().getFullYear()} NØRVA <span>·</span> Designed for Everyday. Defined by You.</p></div>
  </footer>;
}
