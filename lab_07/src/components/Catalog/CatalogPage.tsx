import React, { useEffect, useState } from "react";
import { useProducts } from "../../contexts/ProductContext";
import type { Product, ProductCreateInput, ProductUpdateInput } from "../../types/product.types";
import ProductCard from "./ProductCard";
import ProductForm from "./ProductForm";
import "./Catalog.css";

const CatalogPage: React.FC = () => {
  const { products, loading, fetchProducts, addProduct, updateProduct, deleteProduct } = useProducts();
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  // Загрузка товаров при первом рендере
  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAdd = async (data: ProductCreateInput) => {
    const success = await addProduct(data);
    if (success) {
      setShowAddForm(false);
      alert("Товар добавлен!");
    } else {
      alert("Ошибка добавления");
    }
    return success;
  };

  const handleUpdate = async (data: ProductUpdateInput) => {
    if (!editingProduct) return false;
    const success = await updateProduct(editingProduct.id, data);
    if (success) {
      setEditingProduct(null);
      alert("Товар обновлён!");
    } else {
      alert("Ошибка обновления");
    }
    return success;
  };

  const handleDelete = async (id: number) => {
    const success = await deleteProduct(id);
    if (success) {
      alert("Товар удалён!");
    } else {
      alert("Ошибка удаления");
    }
  };

  if (loading && products.length === 0) {
    return <div className="loading">Загрузка товаров...</div>;
  }

  return (
    <div className="catalog-container">
      <div className="catalog-header">
        <h2>Каталог товаров</h2>
        <button onClick={() => setShowAddForm(!showAddForm)} className="add-button">
          {showAddForm ? "Отмена" : "+ Добавить товар"}
        </button>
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
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onEdit={setEditingProduct}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default CatalogPage;