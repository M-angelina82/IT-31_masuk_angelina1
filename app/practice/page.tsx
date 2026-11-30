
import InteractiveList from "./InteractiveList";

export default async function PracticePage() {
  const items = await Promise.resolve([
    {
      id: 1,
      title: "Основи програмування",
      level: "Початковий",
      hours: 20,
    },
    {
      id: 2,
      title: "HTML та CSS",
      level: "Початковий",
      hours: 30,
    },
    {
      id: 3,
      title: "JavaScript для початківців",
      level: "Початковий",
      hours: 25,
    },
    {
      id: 4,
      title: "React та Next.js",
      level: "Середній",
      hours: 40,
    },
    {
      id: 5,
      title: "Python: поглиблений курс",
      level: "Середній",
      hours: 35,
    },
    {
      id: 6,
      title: "Розробка вебдодатків",
      level: "Середній",
      hours: 45,
    },
  ]);

  return (
    <main>
      <h1>Каталог онлайн-курсів</h1>

      <p>Загальна кількість курсів: {items.length}</p>

      <InteractiveList items={items} />
    </main>
  );
}
