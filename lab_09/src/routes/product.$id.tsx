import { Link, createFileRoute } from "@tanstack/react-router";
import { getValidationMessage } from "../api/products";
import { useProductQuery } from "../hooks/useProducts";

export const Route = createFileRoute("/product/$id")({
  component: ProductDetailsPage,
});

function ProductDetailsPage() {
  const { id } = Route.useParams();
  const productId = Number(id);
  const { data: product, isLoading, isError, error } = useProductQuery(productId);

  if (isLoading) {
    return <div className="loading">Загрузка товара...</div>;
  }

  if (isError || !product) {
    return <div className="error-panel">{getValidationMessage(error, "Товар не найден")}</div>;
  }

  return (
    <section className="product-details">
      <Link to="/catalog">Назад в каталог</Link>
      <h1>{product.title}</h1>
      <p>Цена: {product.price} ₽</p>
      {product.category && <p>Категория: {product.category}</p>}
    </section>
  );
}
