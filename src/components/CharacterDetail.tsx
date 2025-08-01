import { useQuery } from "@tanstack/react-query";
import { fetchCharacterById } from "../api/characterAPI";
import { useParams } from "@tanstack/react-router";

export function CharacterDetail() {
  const { id } = useParams({ from: "/character/$id" });

  const { data, isPending, error } = useQuery({
    queryKey: ["character", id],
    queryFn: () => fetchCharacterById(id),
  });

  if (isPending) return <p>Loading character...</p>;
  if (error) return <p>Error loading character.</p>;

  return (
    <div>
      <h2>{data.name}</h2>
      <img src={data.image} alt={data.name} />
      <p>Status: {data.status}</p>
      <p>Species: {data.species}</p>
      <p>Origin: {data.origin.name}</p>
    </div>
  );
}
