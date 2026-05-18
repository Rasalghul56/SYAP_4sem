import { createFileRoute, redirect } from "@tanstack/react-router";
import { z } from "zod";
import CatalogPage from "../components/Catalog/CatalogPage";

const catalogSearchSchema = z.object({
  category: z.string().min(1).optional(),
  q: z.string().trim().optional(),
});

export const Route = createFileRoute("/catalog")({
  validateSearch: (search) => catalogSearchSchema.parse(search),
  beforeLoad: ({ context }) => {
    if (!context.auth.isAuthenticated) {
      throw redirect({ to: "/login" });
    }
  },
  component: CatalogPage,
});
