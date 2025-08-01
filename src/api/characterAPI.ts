export type Character = {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
  origin: {
    name: string;
  };
};

export async function fetchCharacters(page: number) {
  const res = await fetch(
    `https://rickandmortyapi.com/api/character?page=${page}`
  );
  if (!res.ok) throw new Error("Failed to fetch character list");
  return res.json();
}

export async function fetchCharacterById(id: string) {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  if (!res.ok) throw new Error("Failed to fetch character");
  return res.json();
}
