import { createRoute } from "@tanstack/react-router";
import { CharacterList } from "../components/CharacterList";
import { rootRoute } from "./root";
import { z } from "zod";

export const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: CharacterList,
  validateSearch: z.object({
    page: z.string().optional(),
  }),
});
