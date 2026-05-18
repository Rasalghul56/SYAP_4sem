import { z } from "zod";
import {
  ProductSchema,
  type Product,
  type ProductCreateInput,
  type ProductUpdateInput,
} from "../types/product.types";

const API_URL = "https://dummyjson.com/products";

const ProductsResponseSchema = z.object({
  products: z.array(z.unknown()),
});

const remoteProductIds = new Set<number>();
const deletedProductIds = new Set<number>();
const updatedProducts = new Map<number, ProductUpdateInput>();
let createdProducts: Product[] = [];

export class DataValidationError extends Error {
  constructor() {
    super("Ошибка структуры данных");
    this.name = "DataValidationError";
  }
}

const parseProduct = (data: unknown): Product => {
  try {
    return ProductSchema.parse(data);
  } catch {
    throw new DataValidationError();
  }
};

const parseProductsResponse = (data: unknown): Product[] => {
  try {
    return ProductsResponseSchema.parse(data).products.map((product) => ProductSchema.parse(product));
  } catch {
    throw new DataValidationError();
  }
};

const ensureResponse = (response: Response, message: string) => {
  if (!response.ok) {
    throw new Error(message);
  }
};

const mergeLocalChanges = (products: Product[]) => {
  remoteProductIds.clear();
  products.forEach((product) => remoteProductIds.add(product.id));

  const remoteProducts = products
    .filter((product) => !deletedProductIds.has(product.id))
    .map((product) => ({
      ...product,
      ...updatedProducts.get(product.id),
    }));

  return [...createdProducts, ...remoteProducts];
};

export const getValidationMessage = (error: unknown, fallback: string) => {
  return error instanceof DataValidationError ? "Ошибка структуры данных" : fallback;
};

export const fetchProducts = async (category?: string, query?: string): Promise<Product[]> => {
  const response = await fetch(API_URL);
  ensureResponse(response, "Ошибка загрузки товаров");

  const data = await response.json();
  let products = mergeLocalChanges(parseProductsResponse(data));

  if (category) {
    products = products.filter((product) => product.category === category);
  }

  if (query) {
    const normalizedQuery = query.toLowerCase();
    products = products.filter((product) => product.title.toLowerCase().includes(normalizedQuery));
  }

  return products;
};

export const fetchProduct = async (id: number): Promise<Product> => {
  const localProduct = createdProducts.find((product) => product.id === id);
  if (localProduct) return localProduct;
  if (deletedProductIds.has(id)) throw new Error("Товар не найден");

  const response = await fetch(`${API_URL}/${id}`);
  ensureResponse(response, "Товар не найден");

  return {
    ...parseProduct(await response.json()),
    ...updatedProducts.get(id),
  };
};

export const addProduct = async (product: ProductCreateInput): Promise<Product> => {
  if (remoteProductIds.has(product.id) || createdProducts.some((item) => item.id === product.id)) {
    throw new Error("Такой ID уже существует");
  }

  const response = await fetch(`${API_URL}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: product.title,
      price: product.price,
      category: product.category ?? "custom",
    }),
  });
  ensureResponse(response, "Ошибка добавления товара");

  const data = (await response.json()) as Partial<Product>;
  const newProduct = parseProduct({
    id: product.id,
    title: data.title ?? product.title,
    price: data.price ?? product.price,
    category: data.category ?? product.category ?? "custom",
  });

  createdProducts = [newProduct, ...createdProducts.filter((item) => item.id !== newProduct.id)];
  deletedProductIds.delete(newProduct.id);
  return newProduct;
};

export const updateProduct = async ({
  id,
  product,
}: {
  id: number;
  product: ProductUpdateInput;
}): Promise<Product> => {
  const localProduct = createdProducts.find((item) => item.id === id);

  if (localProduct) {
    const updatedProduct = parseProduct({ ...localProduct, ...product });
    createdProducts = createdProducts.map((item) => (item.id === id ? updatedProduct : item));
    return updatedProduct;
  }

  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  ensureResponse(response, "Ошибка обновления товара");

  const updatedProduct = parseProduct({
    ...(await response.json()),
    id,
    ...product,
  });

  updatedProducts.set(id, {
    title: updatedProduct.title,
    price: updatedProduct.price,
    category: updatedProduct.category,
  });

  return updatedProduct;
};

export const deleteProduct = async (id: number): Promise<void> => {
  const localProduct = createdProducts.find((product) => product.id === id);

  if (localProduct) {
    createdProducts = createdProducts.filter((product) => product.id !== id);
    return;
  }

  const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  ensureResponse(response, "Ошибка удаления товара");

  deletedProductIds.add(id);
  updatedProducts.delete(id);
};
