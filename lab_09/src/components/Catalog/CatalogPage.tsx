import React, { useState } from "react";
import { Link, useSearch } from "@tanstack/react-router";
import { useRecoilState, useRecoilValue, useResetRecoilState, useSetRecoilState } from "recoil";
import {
  useAddProductMutation,
  useDeleteProductMutation,
  useProductsQuery,
  useUpdateProductMutation,
} from "../../hooks/useProducts";
import { getValidationMessage } from "../../api/products";
import { cartState, favoritesState } from "../../state/shopState";
import { productListClassState, uiSettingsState } from "../../state/uiState";
import type { Product, ProductCreateInput, ProductUpdateInput } from "../../types/product.types";
import ProductCard from "./ProductCard";
import ProductForm from "./ProductForm";
import "./Catalog.css";

const categories = ["smartphones", "laptops", "fragrances", "skincare", "groceries", "home-decoration"];

const CatalogPage: React.FC = () => {
  const { category } = useSearch({ from: "/catalog" });
  const { data: products = [], isLoading, isError, error } = useProductsQuery(category);
  const addProductMutation = useAddProductMutation();
  const updateProductMutation = useUpdateProductMutation();
  const deleteProductMutation = useDeleteProductMutation();
  const [uiSettings, setUiSettings] = useRecoilState(uiSettingsState);
  const productListClassName = useRecoilValue(productListClassState);
  const resetFavorites = useResetRecoilState(favoritesState);
  const setCart = useSetRecoilState(cartState);
  const setFavorites = useSetRecoilState(favoritesState);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAdd = async (data: ProductCreateInput) => {
    try {
      await addProductMutation.mutateAsync(data);
      setShowAddForm(false);
      alert("Товар добавлен!");
      return true;
    } catch (mutationError) {
      alert(getValidationMessage(mutationError, "Ошибка добавления"));
      return false;
    }
  };

  const handleUpdate = async (data: ProductUpdateInput) => {
    if (!editingProduct) return false;
    try {
      await updateProductMutation.mutateAsync({ id: editingProduct.id, product: data });
      setEditingProduct(null);
      alert("Товар обновлён!");
      return true;
    } catch (mutationError) {
      alert(getValidationMessage(mutationError, "Ошибка обновления"));
      return false;
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteProductMutation.mutateAsync(id);
      setCart((items) => items.filter((item) => item.id !== id));
      setFavorites((ids) => ids.filter((favoriteId) => favoriteId !== id));
      alert("Товар удалён!");
    } catch (mutationError) {
      alert(getValidationMessage(mutationError, "Ошибка удаления"));
    }
  };

  if (isLoading) {
    return <div className="loading">Загрузка товаров...</div>;
  }

  if (isError) {
    return <div className="error-panel">{getValidationMessage(error, "Ошибка загрузки товаров")}</div>;
  }

  return (
    <div className="catalog-container">
      <div className="catalog-header">
        <div>
          <h2>Каталог товаров</h2>
          <p>{category ? `Фильтр по категории: ${category}` : "Все категории"}</p>
        </div>
        <div className="catalog-actions">
          <button
            type="button"
            onClick={() =>
              setUiSettings((settings) => ({
                ...settings,
                viewMode: settings.viewMode === "grid" ? "list" : "grid",
              }))
            }
          >
            {uiSettings.viewMode === "grid" ? "Режим списка" : "Режим сетки"}
          </button>
          <button
            type="button"
            onClick={() =>
              setUiSettings((settings) => ({
                ...settings,
                theme: settings.theme === "light" ? "dark" : "light",
              }))
            }
          >
            Тема: {uiSettings.theme === "light" ? "светлая" : "тёмная"}
          </button>
          <button type="button" onClick={resetFavorites}>
            Очистить избранное
          </button>
          <button onClick={() => setShowAddForm(!showAddForm)} className="add-button">
            {showAddForm ? "Отмена" : "+ Добавить товар"}
          </button>
        </div>
      </div>

      <div className="category-filter">
        <Link to="/catalog" search={{}} className={!category ? "filter-link active" : "filter-link"}>
          Все
        </Link>
        {categories.map((item) => (
          <Link
            key={item}
            to="/catalog"
            search={{ category: item }}
            className={category === item ? "filter-link active" : "filter-link"}
          >
            {item}
          </Link>
        ))}
      </div>

      {showAddForm && (
        <ProductForm
          product={null}
          existingIds={products.map((p) => p.id)}
          onSubmit={handleAdd}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      {editingProduct && (
        <ProductForm
          product={editingProduct}
          existingIds={products.map((p) => p.id)}
          onSubmit={handleUpdate}
          onCancel={() => setEditingProduct(null)}
        />
      )}

      <div className={productListClassName}>
        {products.length > 0 ? products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onEdit={setEditingProduct}
            onDelete={handleDelete}
          />
        )) : <p>Товары не найдены.</p>}
      </div>
    </div>
  );
};

export default CatalogPage;