import { useParams } from "@tanstack/react-router";
import { useCharacterQuery } from "../queries/characterQueries";

export function CharacterDetail() {
  const { id } = useParams({ from: "/character/$id" }); // Using useParams because the route path is /character/:id, which matches a URL like /character/1
  const { data, isPending, error } = useCharacterQuery(id);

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
