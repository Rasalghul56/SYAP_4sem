import { createFileRoute, redirect } from "@tanstack/react-router";
import CartPage from "../components/Cart/CartPage";

export const Route = createFileRoute("/cart")({
  beforeLoad: ({ context }) => {
    if (!context.auth.isAuthenticated) {
      throw redirect({ to: "/login" });
    }
  },
  component: CartPage,
});
