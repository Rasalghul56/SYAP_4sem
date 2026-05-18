import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

function LandingPage() {
  return (
    <section className="landing">
      <h1>Мой магазин</h1>
      <p>
        ЛР 8: каталог переведён на TanStack Router, TanStack Query и Zod-валидацию
        ответов API.
      </p>
      <Link to="/catalog" className="primary-link">
        Перейти в каталог
      </Link>
    </section>
  );
}
