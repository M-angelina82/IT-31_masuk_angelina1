"use client";

import { useState } from "react";
import type { Product } from "../catalog/page";

export default function Filter({ products }: { products: Product[] }) {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <input
        className="search"
        type="text"
        placeholder="Пошук товарів..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <p>Знайдено товарів: {filteredProducts.length}</p>

      <div className="products">
        {filteredProducts.map((product) => (
          <article className="product" key={product.id}>
            <img src={product.thumbnail} alt={product.title} />
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <strong>{product.price} $</strong>
          </article>
        ))}
      </div>

      {filteredProducts.length === 0 && <p>Товарів не знайдено.</p>}
    </section>
  );
}
