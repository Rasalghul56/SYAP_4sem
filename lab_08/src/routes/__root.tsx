import { Outlet, createRootRouteWithContext } from "@tanstack/react-router";
import Navbar from "../components/common/Navbar";
import type { RouterContext } from "../routerContext";

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
});

function RootLayout() {
  return (
    <>
      <Navbar />
      <main className="page-content">
        <Outlet />
      </main>
    </>
  );
}
