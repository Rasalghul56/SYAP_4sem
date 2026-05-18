import React, { useState } from "react";
import type { FormEvent } from "react";
import {
  ProductCreateSchema,
  ProductUpdateSchema,
  type Product,
  type ProductCreateInput,
  type ProductUpdateInput,
} from "../../types/product.types";

type ProductFormBaseProps = {
  existingIds: number[];
  onCancel: () => void;
};

type ProductFormAddProps = ProductFormBaseProps & {
  product?: null;
  onSubmit: (data: ProductCreateInput) => Promise<boolean>;
};

type ProductFormEditProps = ProductFormBaseProps & {
  product: Product;
  onSubmit: (data: ProductUpdateInput) => Promise<boolean>;
};

type ProductFormProps = ProductFormAddProps | ProductFormEditProps;

const generateRandomUnusedId = (usedIds: Set<number>) => {
  // Генерируем положительный свободный id
  const currentMax = usedIds.size > 0 ? Math.max(...Array.from(usedIds)) : 0;
  const base = Math.max(1, currentMax + 1);

  // Пробуем рандом в окне [base .. base + 1_000_000)
  for (let i = 0; i < 50; i++) {
    const candidate = base + Math.floor(Math.random() * 1_000_000);
    if (!usedIds.has(candidate)) return candidate;
  }

  // fallback: просто ищем следующий свободный
  let fallback = base;
  while (usedIds.has(fallback)) fallback++;
  return fallback;
};

const ProductForm: React.FC<ProductFormProps> = ({ product, existingIds, onSubmit, onCancel }) => {
  const isEdit = Boolean(product);
  const usedIds = new Set(existingIds.filter((existingId) => existingId !== product?.id));

  const [id, setId] = useState(() => {
    if (product) return product.id.toString();
    return generateRandomUnusedId(usedIds).toString();
  });
  const [title, setTitle] = useState(product?.title || "");
  const [price, setPrice] = useState(product?.price?.toString() || "");
  const [category, setCategory] = useState(product?.category || "custom");
  const [errors, setErrors] = useState<{ id?: string; title?: string; price?: string; category?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const priceNum = parseFloat(price);
    const idNum = parseInt(id, 10);
    const baseData = { title, price: priceNum, category };
    const data = isEdit ? baseData : { id: idNum, ...baseData };

    // Валидация через safeParse
    const result = (isEdit ? ProductUpdateSchema : ProductCreateSchema).safeParse(data);

    if (!result.success) {
      // Используем .flatten() для безопасного извлечения ошибок
      const flattened = result.error.flatten();
      setErrors({
        id: !isEdit ? (flattened.fieldErrors as { id?: string[] }).id?.[0] : undefined,
        title: flattened.fieldErrors.title?.[0],
        price: flattened.fieldErrors.price?.[0],
        category: flattened.fieldErrors.category?.[0],
      });
      setSubmitting(false);
      return;
    }

    if (!isEdit && usedIds.has((result.data as ProductCreateInput).id)) {
      setErrors({ id: "Такой ID уже существует. Выберите другой.", title: undefined, price: undefined });
      setSubmitting(false);
      return;
    }

    // Очищаем ошибки и отправляем
    setErrors({});
    const success = await (isEdit
      ? (onSubmit as ProductFormEditProps["onSubmit"])(result.data as ProductUpdateInput)
      : (onSubmit as ProductFormAddProps["onSubmit"])(result.data as ProductCreateInput));
    if (success) {
      onCancel();
    }
    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20, padding: 15, border: "1px solid #ccc", borderRadius: 8 }}>
      <h3>{product ? "Редактировать товар" : "Добавить товар"}</h3>

      {!isEdit && (
        <div style={{ marginBottom: 10 }}>
          <label>ID: </label>
          <div style={{ display: "flex", gap: 10 }}>
            <input
              type="number"
              min={1}
              step={1}
              value={id}
              onChange={(e) => setId(e.target.value)}
              style={{ width: "100%", padding: 5 }}
            />
            <button
              type="button"
              onClick={() => setId(generateRandomUnusedId(usedIds).toString())}
              disabled={submitting}
            >
              Случайный
            </button>
          </div>
          {errors.id && <span style={{ color: "red" }}>{errors.id}</span>}
        </div>
      )}

      <div style={{ marginBottom: 10 }}>
        <label>Название: </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "100%", padding: 5 }}
        />
        {errors.title && <span style={{ color: "red" }}>{errors.title}</span>}
      </div>
      <div style={{ marginBottom: 10 }}>
        <label>Цена: </label>
        <input
          type="number"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ width: "100%", padding: 5 }}
        />
        {errors.price && <span style={{ color: "red" }}>{errors.price}</span>}
      </div>
      <div style={{ marginBottom: 10 }}>
        <label>Категория: </label>
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ width: "100%", padding: 5 }}
        />
        {errors.category && <span style={{ color: "red" }}>{errors.category}</span>}
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <button type="submit" disabled={submitting}>
          {submitting ? "..." : product ? "Сохранить" : "Создать"}
        </button>
        <button type="button" onClick={onCancel}>
          Отмена
        </button>
      </div>
    </form>
  );
};

export default ProductForm;