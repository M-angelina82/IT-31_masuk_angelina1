"use client";

export default function Error({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="container">
      <h1>Не вдалося завантажити каталог</h1>
      <button className="button" onClick={() => reset()}>
        Спробувати ще раз
      </button>
    </main>
  );
}
