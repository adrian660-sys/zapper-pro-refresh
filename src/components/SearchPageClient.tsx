"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type SearchItem = {
  title: string;
  href: string;
};

type SearchPageProps = {
  items: SearchItem[];
};

export function SearchPageClient({ items }: SearchPageProps) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return items
      .filter((item) => item.title.toLowerCase().includes(q))
      .slice(0, 30);
  }, [items, query]);

  return (
    <section className="search-section">
      <div className="container">
        <h1 className="page-hero-title" style={{ marginBottom: "1rem" }}>
          Iskalnik Zapper-Pro.si
        </h1>
        <input
          type="search"
          className="search-input"
          placeholder="Iscite po naslovih strani in clankov..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Iskanje"
        />
        {query.trim() && (
          <ul className="search-results">
            {results.length === 0 ? (
              <li>Ni zadetkov za &ldquo;{query}&rdquo;</li>
            ) : (
              results.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.title}</Link>
                </li>
              ))
            )}
          </ul>
        )}
      </div>
    </section>
  );
}
