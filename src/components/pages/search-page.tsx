"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { products, searchProducts } from "@/lib/products";
import { Icon } from "@/components/icons";
import { ProductGrid } from "@/components/ui";

export function SearchPage() {
  const params = useSearchParams();
  const queryParam = params.get("q") ?? "";
  const [query, setQuery] = useState(queryParam);
  useEffect(() => setQuery(queryParam), [queryParam]);
  const results = useMemo(() => query.trim() ? searchProducts(query) : [], [query]);
  const popular = products.filter((product) => product.isBestseller).slice(0, 4);
  const submit = (event: FormEvent) => { event.preventDefault(); const url = new URL(window.location.href); url.searchParams.set("q", query.trim()); window.history.replaceState(null, "", url); };
  return <div className="search-results-page page-shell"><div className="search-results-heading"><p className="eyebrow">A more considered search</p><h1>{query ? <>Looking for <em>“{query}”?</em></> : <>Find your <em>everyday.</em></>}</h1><p>Search across pieces, categories, colours and the details that matter.</p><form className="results-search-form" onSubmit={submit}><Icon name="search" size={20} /><label className="sr-only" htmlFor="results-query">Search products</label><input id="results-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try “overshirt”, “cotton” or “olive”" autoFocus /><button type="button" className="text-button" onClick={() => setQuery("")} aria-label="Clear search">{query ? <Icon name="close" size={17} /> : null}</button><button type="submit" className="button button-dark">Search</button></form></div>
    {query ? <section className="search-results-content"><div className="search-results-meta"><p><strong>{results.length}</strong> {results.length === 1 ? "piece" : "pieces"} found for <em>“{query}”</em></p><span>Names · categories · descriptions · colours · tags</span></div><ProductGrid items={results} emptyTitle="No pieces found for that search." emptyText="Try a different phrase or explore our popular everyday essentials." /></section> : <section className="search-popular"><div className="section-heading"><div><p className="eyebrow">A good place to start</p><h2>Popular <em>pieces.</em></h2></div></div><ProductGrid items={popular} /></section>}
  </div>;
}
