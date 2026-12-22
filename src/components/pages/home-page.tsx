"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { products } from "@/lib/products";
import { useStore } from "@/lib/store";
import { Icon } from "@/components/icons";
import { ProductGrid, ProductImage } from "@/components/ui";

const categories = [
  { title: "Men’s clothing", detail: "An everyday point of view", href: "/shop?department=Men", image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1100&q=85", alt: "A considered everyday menswear look" },
  { title: "Women’s clothing", detail: "Pieces in quiet balance", href: "/shop?department=Women", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1100&q=85", alt: "Contemporary womenswear in a warm urban setting" },
  { title: "Everyday essentials", detail: "The pieces you return to", href: "/shop?collection=The%20Everyday%20Edit", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1100&q=85", alt: "An editorial neutral-toned everyday outfit" },
  { title: "Accessories", detail: "The finishing details", href: "/shop?category=Accessories", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1100&q=85", alt: "Minimal everyday carry accessories" },
];

const benefits = [
  { icon: "sparkles" as const, title: "Thoughtfully curated", copy: "A focused edit of easy, considered pieces." },
  { icon: "leaf" as const, title: "Everyday comfort", copy: "Comfort-led shapes made for real routines." },
  { icon: "refresh" as const, title: "Versatile styling", copy: "Simple pieces, plenty of ways to wear them." },
  { icon: "shield" as const, title: "A considered checkout", copy: "Your demo order stays on this device." },
];

export function HomePage() {
  const arrivals = products.filter((product) => product.isNew).slice(0, 8);
  const bestsellers = products.filter((product) => product.isBestseller).slice(0, 6);
  return <>
    <section className="hero" aria-labelledby="hero-title"><ProductImage priority src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2200&q=90" alt="NØRVA-inspired modern silhouettes in a sunlit architectural setting" className="hero-image" /><div className="hero-shade" /><div className="hero-content"><p className="eyebrow hero-eyebrow">A new perspective on the everyday <span>— 01 / 25</span></p><h1 id="hero-title">Less, But<br /><em>Better.</em></h1><p className="hero-copy">Thoughtfully selected essentials. Timeless silhouettes. Everyday pieces designed to move with you.</p><div className="hero-actions"><Link href="/shop" className="button button-dark">Shop collection <Icon name="arrow-right" size={17} /></Link><Link href="/shop?new=true" className="hero-secondary-link">Explore new arrivals <Icon name="arrow-up-right" size={16} /></Link></div></div><div className="hero-caption"><span>Quiet forms. Considered details.</span><span>01 / 04</span></div></section>

    <section className="section-block category-section"><div className="section-heading"><div><p className="eyebrow">The NØRVA edit</p><h2>Find your <em>everyday.</em></h2></div><Link href="/shop" className="text-button">Shop all pieces <Icon name="arrow-right" size={16} /></Link></div><div className="category-grid">{categories.map((category, index) => <Link href={category.href} className={`category-card category-card-${index + 1}`} key={category.title}><ProductImage src={category.image} alt={category.alt} /><span className="category-card-shade" /><span className="category-card-content"><small>{category.detail}</small><strong>{category.title}</strong><span className="category-arrow"><Icon name="arrow-up-right" size={17} /></span></span></Link>)}</div></section>

    <section className="section-block new-arrivals-section"><div className="section-heading"><div><p className="eyebrow">Just landed · 08 considered pieces</p><h2>New <em>arrivals.</em></h2></div><Link href="/shop?new=true" className="text-button">View all new pieces <Icon name="arrow-right" size={16} /></Link></div><ProductGrid items={arrivals} /><div className="section-mobile-cta"><Link href="/shop?new=true" className="button button-outline">Explore all new arrivals <Icon name="arrow-right" size={16} /></Link></div></section>

    <section className="philosophy-section"><div className="philosophy-image-wrap"><ProductImage src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1350&q=85" alt="A quiet, contemporary fashion moment in natural light" /><span className="image-caption">A considered kind of everyday.</span></div><div className="philosophy-copy"><p className="eyebrow">Less noise. More meaning.</p><h2>Made for the<br /><em>everyday.</em></h2><p>We believe the pieces we reach for most should feel like the ones we thought about most. NØRVA brings together simplicity, versatility and comfort in a wardrobe that leaves room for your own point of view.</p><p>Not more. Just more considered.</p><Link href="/about" className="text-button">A little about us <Icon name="arrow-right" size={16} /></Link><div className="philosophy-index">01 <span>—</span> 04</div></div></section>

    <section className="campaign-section" id="collection"><ProductImage src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=2000&q=90" alt="A relaxed modern outfit in a softly lit urban setting" /><div className="campaign-overlay" /><div className="campaign-content"><p className="eyebrow">A collection for the in-between</p><h2>The Everyday<br /><em>Edit.</em></h2><p>A considered collection of versatile essentials for everyday living.</p><Link href="/shop?collection=The%20Everyday%20Edit" className="button button-light">Shop the collection <Icon name="arrow-right" size={17} /></Link></div><span className="campaign-stamp">A considered wardrobe<br />NØRVA / 01</span></section>

    <section className="section-block bestsellers-section"><div className="section-heading"><div><p className="eyebrow">The pieces you come back to</p><h2>Quiet <em>favourites.</em></h2></div><Link href="/shop?bestseller=true" className="text-button">Shop bestsellers <Icon name="arrow-right" size={16} /></Link></div><p className="illustrative-rating-note">Ratings and review counts are illustrative portfolio-demo data.</p><ProductGrid items={bestsellers} /></section>

    <section className="benefits-section"><div className="benefits-intro"><p className="eyebrow">The NØRVA point of view</p><h2>Good things,<br /><em>kept simple.</em></h2></div>{benefits.map((benefit, index) => <article key={benefit.title} className="benefit-card"><span className="benefit-icon"><Icon name={benefit.icon} size={21} /></span><span className="benefit-number">0{index + 1}</span><h3>{benefit.title}</h3><p>{benefit.copy}</p></article>)}</section>
    <NewsletterSection />
  </>;
}

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const { showToast } = useStore();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setSuccess(false); setMessage("Please enter a valid email address."); return; }
    try {
      const existing = JSON.parse(localStorage.getItem("norva-demo-newsletter") || "[]") as string[];
      if (!existing.includes(email.trim().toLowerCase())) localStorage.setItem("norva-demo-newsletter", JSON.stringify([...existing, email.trim().toLowerCase()]));
      setSuccess(true); setMessage("You’re on the list — saved on this device. No email was sent."); setEmail(""); showToast("Demo newsletter subscription saved");
    } catch { setSuccess(true); setMessage("Thanks for your interest. This is a local demo only; no email was sent."); }
  };
  return <section className="newsletter-section" id="newsletter"><div className="newsletter-symbol">N<span>Ø</span></div><div className="newsletter-copy"><p className="eyebrow">A note from NØRVA</p><h2>Stay in the <em>loop.</em></h2><p>Discover new arrivals, collection updates and stories from NØRVA.</p></div><form className="newsletter-form" onSubmit={submit} noValidate><label className="sr-only" htmlFor="newsletter-email">Email address</label><div className="newsletter-input-row"><input id="newsletter-email" type="email" autoComplete="email" placeholder="Your email address" value={email} onChange={(event) => { setEmail(event.target.value); setMessage(""); }} aria-invalid={Boolean(message && !success)} required /><button type="submit" className="button button-dark">Sign me up <Icon name="arrow-right" size={16} /></button></div><p className={`form-message ${success ? "form-success" : ""}`} role="status">{message || "A small note now and then. Unsubscribe whenever you like."}</p><p className="micro-note">Demo subscription only — your email stays in this browser.</p></form></section>;
}
