import React, { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import {
  useAddProductMutation,
  useDeleteProductMutation,
  useProductsQuery,
  useUpdateProductMutation,
} from "../../hooks/useProducts";
import { getValidationMessage } from "../../api/products";
import type { Product, ProductCreateInput, ProductUpdateInput } from "../../types/product.types";
import ProductCard from "./ProductCard";
import ProductForm from "./ProductForm";
import "./Catalog.css";

const categories = ["smartphones", "laptops", "fragrances", "skincare", "groceries", "home-decoration"];

const CatalogPage: React.FC = () => {
  const navigate = useNavigate({ from: "/catalog" });
  const { category, q } = useSearch({ from: "/catalog" });
  const { data: products = [], isLoading, isError, error } = useProductsQuery(category, q);
  const addProductMutation = useAddProductMutation();
  const updateProductMutation = useUpdateProductMutation();
  const deleteProductMutation = useDeleteProductMutation();
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const preservedSearch = q ? { q } : {};

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const query = formData.get("q")?.toString().trim();

    navigate({
      search: (previousSearch) => ({
        ...previousSearch,
        q: query || undefined,
      }),
    });
  };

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
          <p>
            {category ? `Фильтр по категории: ${category}` : "Все категории"}
            {q ? `, поиск: ${q}` : ""}
          </p>
        </div>
        <button onClick={() => setShowAddForm(!showAddForm)} className="add-button">
          {showAddForm ? "Отмена" : "+ Добавить товар"}
        </button>
      </div>

      <form className="search-panel" onSubmit={handleSearchSubmit} key={q ?? "empty-search"}>
        <label htmlFor="product-search">Поиск по названию</label>
        <div className="search-row">
          <input
            id="product-search"
            name="q"
            type="search"
            defaultValue={q ?? ""}
            placeholder="Например, phone"
          />
          <button type="submit">Найти</button>
          {q && (
            <button
              type="button"
              onClick={() =>
                navigate({
                  search: (previousSearch) => ({ ...previousSearch, q: undefined }),
                })
              }
            >
              Сбросить
            </button>
          )}
        </div>
      </form>

      <div className="category-filter">
        <Link to="/catalog" search={preservedSearch} className={!category ? "filter-link active" : "filter-link"}>
          Все
        </Link>
        {categories.map((item) => (
          <Link
            key={item}
            to="/catalog"
            search={{ ...preservedSearch, category: item }}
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

      <div className="products-grid">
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