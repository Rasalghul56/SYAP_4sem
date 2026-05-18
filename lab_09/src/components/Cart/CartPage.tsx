import React from "react";
import { Link } from "@tanstack/react-router";
import { useRecoilValue, useResetRecoilState, useSetRecoilState } from "recoil";
import { getValidationMessage } from "../../api/products";
import { useProductsQuery } from "../../hooks/useProducts";
import { cartCountState, cartProductsSelector, cartState } from "../../state/shopState";
import "../Catalog/Catalog.css";
import "./CartPage.css";

const CartPage: React.FC = () => {
  const { data: products = [], isLoading, isError, error } = useProductsQuery();
  const cartProducts = useRecoilValue(cartProductsSelector(products));
  const cartCount = useRecoilValue(cartCountState);
  const setCart = useSetRecoilState(cartState);
  const clearCart = useResetRecoilState(cartState);

  const increment = (id: number) => {
    setCart((items) =>
      items.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)),
    );
  };

  const decrement = (id: number) => {
    setCart((items) =>
      items
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const remove = (id: number) => {
    setCart((items) => items.filter((item) => item.id !== id));
  };

  if (isLoading) {
    return <div className="loading">Загрузка корзины...</div>;
  }

  if (isError) {
    return <div className="error-panel">{getValidationMessage(error, "Ошибка загрузки товаров")}</div>;
  }

  return (
    <section className="cart-page">
      <div className="cart-header">
        <div>
          <h1>Корзина</h1>
          <p>Количество меняется локально через Recoil, без запросов к API.</p>
        </div>
        <button type="button" onClick={clearCart} disabled={cartCount === 0}>
          Очистить все
        </button>
      </div>

      {cartProducts.length === 0 ? (
        <div className="empty-cart">
          <p>Корзина пуста.</p>
          <Link to="/catalog">Вернуться в каталог</Link>
        </div>
      ) : (
        <div className="cart-list">
          {cartProducts.map(({ product, quantity }) => (
            <article key={product.id} className="cart-item">
              <div>
                <h3>{product.title}</h3>
                <p>{product.price} ₽</p>
                {product.category && <p>Категория: {product.category}</p>}
              </div>
              <div className="cart-controls">
                <button type="button" onClick={() => decrement(product.id)}>
                  -
                </button>
                <span>{quantity}</span>
                <button type="button" onClick={() => increment(product.id)}>
                  +
                </button>
                <button type="button" onClick={() => remove(product.id)}>
                  Удалить
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default CartPage;
