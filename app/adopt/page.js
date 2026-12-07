import { API } from "../lib/api";
import AdoptForm from "../components/AdoptForm";

export default async function AdoptPage({ searchParams }) {
  const { animal: id } = await searchParams;

  if (!id) {
    notFound();
  }

  const response = await fetch(`${API}/animals/${id}`);

  if (!response.ok) {
    notFound();
  }

  const animal = await response.json();

  return (
    <div className="p-10 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">
        {animal.emoji} {animal.name}-г үрчлэх
      </h1>

      <AdoptForm animal={animal} />
    </div>
  );
}
