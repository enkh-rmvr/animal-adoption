"use client";

import { useState, useEffect } from "react";

export default function SaveButton({ animal }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");

    setSaved(favorites.some((item) => item.id === animal.id));
  }, []);

  function handleSave() {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");

    if (saved) {
      const newFavorites = favorites.filter((item) => item.id !== animal.id);

      localStorage.setItem("favorites", JSON.stringify(newFavorites));
      setSaved(false);
    } else {
      const newFavorites = [
        ...favorites,
        {
          id: animal.id,
          name: animal.name,
          emoji: animal.emoji,
        },
      ];

      localStorage.setItem("favorites", JSON.stringify(newFavorites));
      setSaved(true);
    }
  }

  return (
    <button
      onClick={handleSave}
      className="border rounded-xl cursor-pointer px-6 py-3"
    >
      {saved ? "❤️ Хадгалсан" : "🤍 Хадгалах"}
    </button>
  );
}
