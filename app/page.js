import Link from "next/link";
import AnimalCard from "./components/AnimalCard";
import { API } from "./lib/api";

export default async function Home({ searchParams }) {
  const { type } = await searchParams;

  let url = `${API}/animals`;

  if (type) {
    url = `${API}/animals?type=${type}`;
  }

  const response = await fetch(url);
  const animals = await response.json();

  const filters = [
    { id: "all", name: "Бүгд", emoji: "🐾" },
    { id: "dog", name: "Нохой", emoji: "🐶" },
    { id: "cat", name: "Муур", emoji: "🐱" },
    { id: "rabbit", name: "Туулай", emoji: "🐰" },
    { id: "bird", name: "Шувуу", emoji: "🐦" },
  ];

  return (
    <div className="p-10 w-300 m-auto">
      <h1 className="text-4xl font-bold mb-8">🐾 Амьтдын асрамж</h1>

      <Link href="/favorites" className="text-blue-500">
        ❤️ Хадгалсан амьтад
      </Link>

      <div className="flex gap-4 my-8 flex-wrap">
        {filters.map((item) => (
          <Link
            key={item.id}
            href={item.id === "all" ? "/" : `/?type=${item.id}`}
            className={`border rounded-xl p-3 bg-white ${
              (type || "all") === item.id
                ? "bg-blue-500 text-white"
                : "bg-white text-black"
            }`}
          >
            {item.emoji} {item.name}
          </Link>
        ))}
      </div>

      <p className="mb-6 text-gray-500">{animals.length} амьтан</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {animals.map((animal) => (
          <AnimalCard key={animal.id} animal={animal} />
        ))}
      </div>
    </div>
  );
}
