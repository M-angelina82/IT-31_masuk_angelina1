import Link from "next/link";

export default function Home() {
  return (
    <main className="container home">
      <h1>Ласкаво просимо до Shop!</h1>
      <p>Переглядайте товари, знаходьте потрібне та оформлюйте замовлення онлайн.</p>
      <Link href="/catalog" className="button">Перейти до каталогу</Link>
    </main>
  );
}
