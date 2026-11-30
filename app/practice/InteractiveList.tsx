
"use client";

import { useState } from "react";

type Item = {
  id: number;
  title: string;
  level: string;
  hours: number;
};

export default function InteractiveList({
  items,
}: {
  items: Item[];
}) {
  // Зберігаємо вибраний рівень
  const [level, setLevel] = useState("Усі");

  // Зберігаємо обрані курси
  const [selected, setSelected] = useState<number[]>([]);

  // Фільтруємо курси за рівнем
  const shown = items.filter((item) => {
    return level === "Усі" || item.level === level;
  });

  // Функція вибору курсу
  function chooseCourse(id: number) {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((itemId) => itemId !== id)
        : [...prev, id]
    );
  }

  return (
    <div>
      <h2>Список онлайн-курсів</h2>

      <label htmlFor="level">Фільтр за рівнем: </label>

      <select
        id="level"
        value={level}
        onChange={(e) => setLevel(e.target.value)}
      >
        <option value="Усі">Усі рівні</option>
        <option value="Початковий">Початковий</option>
        <option value="Середній">Середній</option>
      </select>

      <h3>Обрано курсів: {selected.length}</h3>

      {shown.length === 0 ? (
        <p>Нічого не знайдено</p>
      ) : (
        <ul>
          {shown.map((item) => (
            <li key={item.id}>
              <strong>{item.title}</strong>
              <br />
              Рівень: {item.level}
              <br />
              Тривалість: {item.hours} годин
              <br />

              <button onClick={() => chooseCourse(item.id)}>
                {selected.includes(item.id)
                  ? "Обрано ✓"
                  : "Обрати"}
              </button>

              <br />
              <br />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
