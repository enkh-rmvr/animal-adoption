import Link from "next/link";

export default function AnimalCard({ animal }) {
  return (
    <Link href={`/animals/${animal.id}`}>
      <div className="border rounded-2xl p-6 flex flex-col items-center gap-3 hover:shadow-lg">
        <p className="text-6xl">{animal.emoji}</p>

        <h2 className="text-2xl font-bold">{animal.name}</h2>

        <p className="text-gray-500">
          {animal.typeName} · {animal.age} настай
        </p>

        <p>{animal.gender}</p>

        <p className="text-center">{animal.description}</p>
      </div>
    </Link>
  );
}
