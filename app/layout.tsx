import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shop — Інтернет-магазин",
  description: "Каталог товарів та оформлення замовлень",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body>
        <header className="header">
          <Link href="/" className="logo">Shop</Link>
          <nav>
            <Link href="/">Головна</Link>
            <Link href="/catalog">Каталог</Link>
            <Link href="/form">Замовлення</Link>
          </nav>
        </header>
        {children}
        <footer className="footer">Практична робота 11 · Інтернет-магазин</footer>
      </body>
    </html>
  );
}
