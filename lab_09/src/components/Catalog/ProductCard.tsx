import React, { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { cartState, favoritesState } from "../../state/shopState";
import type { Product } from "../../types/product.types";

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onEdit, onDelete }) => {
  const [deleting, setDeleting] = useState(false);
  const favoriteIds = useRecoilValue(favoritesState);
  const setFavoriteIds = useSetRecoilState(favoritesState);
  const setCart = useSetRecoilState(cartState);
  const isFavorite = favoriteIds.includes(product.id);

  const handleDelete = async () => {
    if (window.confirm(`Удалить "${product.title}"?`)) {
      setDeleting(true);
      await onDelete(product.id);
      setDeleting(false);
    }
  };

  const handleFavoriteToggle = () => {
    setFavoriteIds((ids) =>
      ids.includes(product.id) ? ids.filter((id) => id !== product.id) : [...ids, product.id],
    );
  };

  const handleAddToCart = () => {
    setCart((items) => {
      const item = items.find((cartItem) => cartItem.id === product.id);

      if (!item) {
        return [...items, { id: product.id, quantity: 1 }];
      }

      return items.map((cartItem) =>
        cartItem.id === product.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem,
      );
    });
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
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Link to="/product/$id" params={{ id: product.id.toString() }}>
          Подробнее
        </Link>
        <button
          type="button"
          onClick={handleFavoriteToggle}
          className={isFavorite ? "favorite-button active" : "favorite-button"}
          aria-pressed={isFavorite}
        >
          {isFavorite ? "♥ В избранном" : "♡ В избранное"}
        </button>
        <button type="button" onClick={handleAddToCart}>
          В корзину
        </button>
        <button onClick={() => onEdit(product)}>✏️ Изменить</button>
        <button onClick={handleDelete} disabled={deleting} style={{ backgroundColor: "#dc3545" }}>
          {deleting ? "..." : "🗑️ Удалить"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;