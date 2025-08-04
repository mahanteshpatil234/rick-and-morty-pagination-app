import { useQuery } from "@tanstack/react-query";
import { fetchCharacterById, fetchCharacters } from "../api/characterAPI";
import { type Character, type CharactersResponse } from "../types/character";

export const useCharacterQuery = (id: string) =>
  useQuery<Character>({
    queryKey: ["character", id],
    queryFn: () => fetchCharacterById(id),
  });

export const useCharactersQuery = (page: number) =>
  useQuery<CharactersResponse>({
    queryKey: ["characters", page],
    queryFn: () => fetchCharacters(page),
    placeholderData: (prev) => prev,
  });
