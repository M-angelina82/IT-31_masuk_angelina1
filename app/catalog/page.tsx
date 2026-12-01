export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
};

import Filter from "../components/Filter";

export default async function CatalogPage() {
  const response = await fetch("https://dummyjson.com/products?limit=30");

  if (!response.ok) {
    throw new Error("Не вдалося завантажити товари");
  }

  const data: { products: Product[] } = await response.json();

  return (
    <main className="container">
      <h1>Каталог товарів</h1>
      <p>Оберіть потрібний товар або скористайтеся пошуком.</p>
      <Filter products={data.products} />
    </main>
  );
}
