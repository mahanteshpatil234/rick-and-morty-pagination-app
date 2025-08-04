import {
  characterSchema,
  charactersResponseSchema,
} from "../types/character.schema";

export async function fetchCharacters(page: number) {
  const res = await fetch(
    `https://rickandmortyapi.com/api/character?page=${page}`
  );
  if (!res.ok) throw new Error("Failed to fetch character list");
  const json = await res.json();
  return charactersResponseSchema.parse(json);
}

export async function fetchCharacterById(id: string) {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  if (!res.ok) throw new Error("Failed to fetch character");
  const json = await res.json();
  return characterSchema.parse(json);
}
