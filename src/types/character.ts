import { z } from "zod";
import { characterSchema, charactersResponseSchema } from "./character.schema";

export type Character = z.infer<typeof characterSchema>;
export type CharactersResponse = z.infer<typeof charactersResponseSchema>;
