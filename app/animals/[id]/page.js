import Link from "next/link";
import { notFound } from "next/navigation";
import { API } from "../../lib/api";
import SaveButton from "../../components/SaveButton";

export default async function AnimalPage({ params }) {
  const { id } = await params;

  const response = await fetch(`${API}/animals/${id}`);

  if (!response.ok) {
    notFound();
  }

  const animal = await response.json();

  return (
    <div className="p-10  m-auto">
      <Link href="/" className="text-blue-500">
        ← Бүх амьтан
      </Link>

      <div className="border rounded-2xl p-10 mt-8 max-w-2xl">
        <p className="text-8xl text-center mb-6">{animal.emoji}</p>

        <h1 className="text-4xl font-bold text-center mb-4">{animal.name}</h1>

        <div className="flex justify-center gap-4 text-gray-500 mb-6">
          <p>
            {animal.typeName} · {animal.age} настай · {animal.gender}
          </p>
        </div>

        <p className="text-lg mb-6">{animal.description}</p>

        <h2 className="text-xl font-bold mb-3">Дуртай зүйлс</h2>

        <div className="flex gap-3 flex-wrap mb-8">
          {animal.likes.map((like, index) => (
            <span
              key={index}
              className="text-black bg-yellow-100 px-4 py-2 rounded-full"
            >
              💛 {like}
            </span>
          ))}
        </div>

        <div className="flex gap-4 flex-wrap">
          <SaveButton animal={animal} />

          <Link
            href={`/adopt?animal=${animal.id}`}
            className="bg-blue-500 text-white rounded-xl px-6 py-3"
          >
            🏠 Үрчлэх
          </Link>
        </div>
      </div>
    </div>
  );
}
