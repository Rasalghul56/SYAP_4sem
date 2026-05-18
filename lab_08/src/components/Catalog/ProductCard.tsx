import React, { useState } from "react";
import { Link } from "@tanstack/react-router";
import type { Product } from "../../types/product.types";

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onEdit, onDelete }) => {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (window.confirm(`Удалить "${product.title}"?`)) {
      setDeleting(true);
      await onDelete(product.id);
      setDeleting(false);
    }
  };

  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: 8,
      padding: 15,
      display: "flex",
      flexDirection: "column",
      gap: 10
    }}>
      <h3 style={{ margin: 0 }}>{product.title}</h3>
      <p style={{ margin: 0, fontSize: 18, fontWeight: "bold" }}>{product.price} ₽</p>
      {product.category && <p style={{ margin: 0 }}>Категория: {product.category}</p>}
      <div style={{ display: "flex", gap: 10 }}>
        <Link to="/product/$id" params={{ id: product.id.toString() }}>
          Подробнее
        </Link>
        <button onClick={() => onEdit(product)}>✏️ Изменить</button>
        <button onClick={handleDelete} disabled={deleting} style={{ backgroundColor: "#dc3545" }}>
          {deleting ? "..." : "🗑️ Удалить"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;