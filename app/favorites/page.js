"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites") || "[]");

    setFavorites(saved);
  }, []);

  function removeFavorite(id) {
    const newFavorites = favorites.filter((item) => item.id !== id);

    setFavorites(newFavorites);

    localStorage.setItem("favorites", JSON.stringify(newFavorites));
  }

  return (
    <div className="p-10">
      <Link href="/" className="text-blue-500">
        ← Бүх амьтан
      </Link>

      <h1 className="text-3xl font-bold my-8">❤️ Хадгалсан амьтад</h1>

      {favorites.length === 0 ? (
        <p>Одоохондоо хадгалсан амьтан алга.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {favorites.map((animal) => (
            <div
              key={animal.id}
              className="border rounded-2xl p-6 flex flex-col items-center gap-4"
            >
              <Link
                href={`/animals/${animal.id}`}
                className="flex flex-col items-center gap-3"
              >
                <p className="text-6xl">{animal.emoji}</p>

                <h2 className="text-xl font-bold">{animal.name}</h2>
              </Link>

              <button
                onClick={() => removeFavorite(animal.id)}
                className="bg-red-500 cursor-pointer text-white px-5 py-2 rounded-xl"
              >
                Хасах
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
