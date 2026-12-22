"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { products, productCategories, productColours, productSizes, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { Icon } from "@/components/icons";
import { Dialog, ProductGrid, ProductImage } from "@/components/ui";

const pageSize = 12;

export function ShopPage() {
  const params = useSearchParams();
  const paramsKey = params.toString();
  const [category, setCategory] = useState("");
  const [department, setDepartment] = useState("");
  const [collection, setCollection] = useState("");
  const [query, setQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(600000);
  const [size, setSize] = useState("");
  const [colour, setColour] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [newOnly, setNewOnly] = useState(false);
  const [bestsellerOnly, setBestsellerOnly] = useState(false);
  const [sort, setSort] = useState("featured");
  const [limit, setLimit] = useState(pageSize);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const search = new URLSearchParams(paramsKey);
    setCategory(search.get("category") ?? "");
    setDepartment(search.get("department") ?? "");
    setCollection(search.get("collection") ?? "");
    setNewOnly(search.get("new") === "true");
    setBestsellerOnly(search.get("bestseller") === "true");
  }, [paramsKey]);
  useEffect(() => setLimit(pageSize), [category, department, collection, query, maxPrice, size, colour, availableOnly, newOnly, bestsellerOnly, sort]);

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const result = products.filter((product) => {
      const searchMatch = !normalized || [product.name, product.category, product.description, ...product.tags].join(" ").toLowerCase().includes(normalized);
      const categoryMatch = !category || (category === "Clothing" ? product.category !== "Accessories" : product.category === category);
      const audienceMatch = !department || (department === "Everyday" ? product.tags.includes("essentials") || product.collection === "The Everyday Edit" : product.audience === department || product.audience === "Unisex");
      const collectionMatch = !collection || product.collection.toLowerCase() === collection.toLowerCase();
      const sizeMatch = !size || product.sizes.includes(size);
      const colourMatch = !colour || product.colours.some((item) => item.name.toLowerCase() === colour.toLowerCase());
      return searchMatch && categoryMatch && audienceMatch && collectionMatch && sizeMatch && colourMatch && product.price <= maxPrice && (!availableOnly || product.stock > 0) && (!newOnly || product.isNew) && (!bestsellerOnly || product.isBestseller);
    });
    if (sort === "price-low") result.sort((a, b) => a.price - b.price);
    if (sort === "price-high") result.sort((a, b) => b.price - a.price);
    if (sort === "newest") result.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.id.localeCompare(a.id));
    if (sort === "rated") result.sort((a, b) => b.rating - a.rating);
    if (sort === "featured") result.sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller) || Number(b.isNew) - Number(a.isNew));
    return result;
  }, [query, category, department, collection, size, colour, maxPrice, availableOnly, newOnly, bestsellerOnly, sort]);

  const clearFilters = () => { setCategory(""); setDepartment(""); setCollection(""); setQuery(""); setMaxPrice(600000); setSize(""); setColour(""); setAvailableOnly(false); setNewOnly(false); setBestsellerOnly(false); setSort("featured"); };
  const activeFilterCount = [category, department, collection, query, maxPrice < 600000 ? "price" : "", size, colour, availableOnly ? "available" : "", newOnly ? "new" : "", bestsellerOnly ? "bestseller" : ""].filter(Boolean).length;
  const filterPanel = <FilterPanel category={category} setCategory={setCategory} department={department} setDepartment={setDepartment} maxPrice={maxPrice} setMaxPrice={setMaxPrice} size={size} setSize={setSize} colour={colour} setColour={setColour} availableOnly={availableOnly} setAvailableOnly={setAvailableOnly} newOnly={newOnly} setNewOnly={setNewOnly} bestsellerOnly={bestsellerOnly} setBestsellerOnly={setBestsellerOnly} clearFilters={clearFilters} />;

  return <div className="shop-page page-shell"><div className="shop-editorial"><div className="shop-editorial-copy"><p className="eyebrow">A wardrobe, considered</p><h1>Everyday<br /><em>essentials.</em></h1><p>Thoughtful layers, quiet favourites and pieces made to find their way into your every day.</p><span>THE NORVA EDIT · 24 PIECES</span></div><div className="shop-editorial-image"><ProductImage src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=1200&q=85" alt="A neutral, considered everyday fashion look" /></div><div className="shop-editorial-index">01 <span>—</span> 06</div></div>
    <div className="shop-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Shop all</span>{collection ? <><span>/</span><span>{collection}</span></> : null}</div>
    <div className="shop-title-row"><div><p className="eyebrow">The complete collection</p><h2>{collection || (newOnly ? "New arrivals" : bestsellerOnly ? "Quiet favourites" : category || "Shop all pieces")}</h2><p className="shop-subtitle">A focused collection of contemporary essentials, with space for your own point of view.</p></div><div className="shop-toolbar"><button type="button" className="filter-open-button" onClick={() => setFiltersOpen(true)}><Icon name="sliders" size={17} /> Filters {activeFilterCount ? <span>{activeFilterCount}</span> : null}</button><label className="sort-control"><span>Sort by</span><select aria-label="Sort products" value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="newest">Newest</option><option value="rated">Best rated</option></select><Icon name="chevron-down" size={14} /></label></div></div>
    <div className="shop-layout"><aside className="shop-sidebar" aria-label="Product filters">{filterPanel}</aside><section className="shop-results" aria-label="Products"><div className="results-meta"><span><strong>{filteredProducts.length}</strong> pieces <span className="results-context">to explore</span></span><label className="shop-search"><Icon name="search" size={16} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search this collection" aria-label="Search this collection" />{query ? <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><Icon name="close" size={14} /></button> : null}</label></div>
      {activeFilterCount > 0 ? <div className="active-filters"><span>Selected:</span>{category ? <FilterTag label={category} remove={() => setCategory("")} /> : null}{department ? <FilterTag label={department === "Men" ? "Men’s edit" : department === "Women" ? "Women’s edit" : "Everyday edit"} remove={() => setDepartment("")} /> : null}{collection ? <FilterTag label={collection} remove={() => setCollection("")} /> : null}{query ? <FilterTag label={`“${query}”`} remove={() => setQuery("")} /> : null}{maxPrice < 600000 ? <FilterTag label={`Up to ${formatPrice(maxPrice)}`} remove={() => setMaxPrice(600000)} /> : null}{size ? <FilterTag label={`Size ${size}`} remove={() => setSize("")} /> : null}{colour ? <FilterTag label={colour} remove={() => setColour("")} /> : null}{availableOnly ? <FilterTag label="In stock" remove={() => setAvailableOnly(false)} /> : null}{newOnly ? <FilterTag label="New arrivals" remove={() => setNewOnly(false)} /> : null}{bestsellerOnly ? <FilterTag label="Bestsellers" remove={() => setBestsellerOnly(false)} /> : null}<button type="button" className="clear-all-link" onClick={clearFilters}>Clear all</button></div> : null}
      <ProductGrid items={filteredProducts.slice(0, limit)} emptyTitle="No pieces found" emptyText="Try adjusting your search or removing a filter to see more of the collection." onReset={clearFilters} />
      {filteredProducts.length > limit ? <div className="load-more-row"><p>Showing {Math.min(limit, filteredProducts.length)} of {filteredProducts.length} pieces</p><button className="button button-outline" type="button" onClick={() => setLimit((value) => value + pageSize)}>Load more <Icon name="arrow-right" size={16} /></button></div> : null}
      {filteredProducts.length > 0 && filteredProducts.length <= limit ? <p className="catalog-end-note">You’re all caught up. {filteredProducts.length} considered pieces in this edit.</p> : null}</section></div>
    <Dialog open={filtersOpen} onClose={() => setFiltersOpen(false)} title="Refine your edit" className="filter-dialog"><div className="mobile-filter-content">{filterPanel}<button type="button" className="button button-dark mobile-filter-apply" onClick={() => setFiltersOpen(false)}>View {filteredProducts.length} pieces</button></div></Dialog>
  </div>;
}

function FilterTag({ label, remove }: { label: string; remove: () => void }) { return <button className="filter-tag" type="button" onClick={remove}>{label}<Icon name="close" size={12} /></button>; }

function FilterPanel({ category, setCategory, department, setDepartment, maxPrice, setMaxPrice, size, setSize, colour, setColour, availableOnly, setAvailableOnly, newOnly, setNewOnly, bestsellerOnly, setBestsellerOnly, clearFilters }: {
  category: string; setCategory: (value: string) => void; department: string; setDepartment: (value: string) => void; maxPrice: number; setMaxPrice: (value: number) => void; size: string; setSize: (value: string) => void; colour: string; setColour: (value: string) => void; availableOnly: boolean; setAvailableOnly: (value: boolean) => void; newOnly: boolean; setNewOnly: (value: boolean) => void; bestsellerOnly: boolean; setBestsellerOnly: (value: boolean) => void; clearFilters: () => void;
}) {
  return <div className="filter-panel"><div className="filter-panel-heading"><span className="eyebrow">Filter by</span><button type="button" className="text-button" onClick={clearFilters}>Reset</button></div>
    <FilterGroup title="Department"><div className="filter-option-list">{[["", "All pieces"], ["Men", "Men’s clothing"], ["Women", "Women’s clothing"], ["Everyday", "Everyday essentials"]].map(([value, label]) => <label className="filter-radio-row" key={value}><input type="radio" name="department" checked={department === value} onChange={() => setDepartment(value)} /><span>{label}</span></label>)}</div></FilterGroup>
    <FilterGroup title="Category"><select className="filter-select" value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category"><option value="">All categories</option><option value="Clothing">All clothing</option>{productCategories.map((item) => <option key={item} value={item}>{item}</option>)}</select></FilterGroup>
    <FilterGroup title="Price"><div className="price-range-label"><span>Under</span><strong>{formatPrice(maxPrice)}</strong></div><input className="price-range" type="range" min={50000} max={600000} step={50000} value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} aria-label="Maximum price in rupees" /><div className="range-ends"><span>₹500</span><span>₹6,000+</span></div></FilterGroup>
    <FilterGroup title="Size"><select className="filter-select" value={size} onChange={(event) => setSize(event.target.value)} aria-label="Filter by size"><option value="">All sizes</option>{productSizes.map((item) => <option key={item} value={item}>{item}</option>)}</select></FilterGroup>
    <FilterGroup title="Colour"><select className="filter-select" value={colour} onChange={(event) => setColour(event.target.value)} aria-label="Filter by colour"><option value="">All colours</option>{productColours.map((item) => <option key={item} value={item}>{item}</option>)}</select></FilterGroup>
    <FilterGroup title="The edit"><div className="filter-check-stack"><label className="filter-check-row"><input type="checkbox" checked={availableOnly} onChange={(event) => setAvailableOnly(event.target.checked)} /><span>Available now</span></label><label className="filter-check-row"><input type="checkbox" checked={newOnly} onChange={(event) => setNewOnly(event.target.checked)} /><span>New arrivals</span></label><label className="filter-check-row"><input type="checkbox" checked={bestsellerOnly} onChange={(event) => setBestsellerOnly(event.target.checked)} /><span>Bestsellers</span></label></div></FilterGroup>
    <p className="filter-demo-note">Sample catalogue only. Prices and stock shown for demonstration.</p>
  </div>;
}
function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) { return <section className="filter-group"><h3>{title}</h3>{children}</section>; }
