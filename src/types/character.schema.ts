import { z } from "zod";

export const originSchema = z.object({
  name: z.string(),
});
export const characterSchema = z.object({
  id: z.number(),
  name: z.string(),
  status: z.string(),
  species: z.string(),
  image: z.url(),
  origin: originSchema,
});

export const charactersResponseSchema = z.object({
  info: z.object({
    count: z.number(),
    pages: z.number(),
    next: z.string().nullable(),
    prev: z.string().nullable(),
  }),
  results: z.array(characterSchema),
});

// for query param validation
export const characterListSearchSchema = z.object({
  page: z.string().default("1"), // from router search
});
