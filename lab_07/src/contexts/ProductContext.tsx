import React, { createContext, useContext, useReducer, useRef } from "react";
import type { ReactNode } from "react";
import type { Product, ProductCreateInput, ProductUpdateInput } from "../types/product.types";

// Состояние продуктов
interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
}

// Типы Action для CRUD
type ProductAction =
  | { type: "SET_PRODUCTS"; payload: Product[] }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "UPDATE_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: number };

// Начальное состояние
const initialState: ProductState = {
  products: [],
  loading: false,
  error: null,
};

// Редьюсер для продуктов
const productReducer = (state: ProductState, action: ProductAction): ProductState => {
  switch (action.type) {
    case "SET_PRODUCTS":
      return { ...state, products: action.payload, loading: false };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "ADD_PRODUCT":
      return { ...state, products: [action.payload, ...state.products] };
    case "UPDATE_PRODUCT":
      return {
        ...state,
        products: state.products.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    case "DELETE_PRODUCT":
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload),
      };
    default:
      return state;
  }
};

// Тип для контекста
interface ProductContextType extends ProductState {
  fetchProducts: () => Promise<void>;
  addProduct: (product: ProductCreateInput) => Promise<boolean>;
  updateProduct: (id: number, product: ProductUpdateInput) => Promise<boolean>;
  deleteProduct: (id: number) => Promise<boolean>;
}

// Создаём контекст
const ProductContext = createContext<ProductContextType | undefined>(undefined);

// API URL
const API_URL = "https://dummyjson.com/products";

// Провайдер
export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);
  const remoteProductIds = useRef<Set<number>>(new Set());
  const nextLocalProductId = useRef(-1);

  // GET: загрузка продуктов
  const fetchProducts = async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      // DummyJSON возвращает products с полями id, title, price
      const products = data.products.map((p: any) => ({
        id: p.id,
        title: p.title,
        price: p.price,
      }));
      remoteProductIds.current = new Set(products.map((product: Product) => product.id));
      dispatch({ type: "SET_PRODUCTS", payload: products });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Ошибка загрузки товаров" });
    }
  };

  // POST: создание продукта
  const addProduct = async (product: ProductCreateInput): Promise<boolean> => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const isIdTaken =
        remoteProductIds.current.has(product.id) || state.products.some((p) => p.id === product.id);
      if (isIdTaken) {
        dispatch({ type: "SET_ERROR", payload: "Такой ID уже существует" });
        return false;
      }

      const response = await fetch(`${API_URL}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // DummyJSON id игнорирует/переопределяет, поэтому отправляем только данные товара.
        body: JSON.stringify({ title: product.title, price: product.price }),
      });
      const data = await response.json();
      if (response.ok) {
        // DummyJSON для add всегда возвращает один и тот же id,
        // поэтому локальным товарам назначаем собственный уникальный id.
        const newProduct: Product = {
          id: product.id ?? nextLocalProductId.current--,
          title: data.title ?? product.title,
          price: data.price ?? product.price,
        };
        dispatch({ type: "ADD_PRODUCT", payload: newProduct });
        return true;
      }
      return false;
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Ошибка добавления товара" });
      return false;
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  // PUT: обновление продукта
  const updateProduct = async (id: number, product: ProductUpdateInput): Promise<boolean> => {
    dispatch({ type: "SET_LOADING", payload: true });

    if (!remoteProductIds.current.has(id)) {
      dispatch({
        type: "UPDATE_PRODUCT",
        payload: {
          id,
          ...product,
        },
      });
      dispatch({ type: "SET_LOADING", payload: false });
      return true;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });
      const data = await response.json();
      if (response.ok) {
        const updatedProduct: Product = {
          id: data.id,
          title: data.title,
          price: data.price,
        };
        dispatch({ type: "UPDATE_PRODUCT", payload: updatedProduct });
        return true;
      }
      return false;
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Ошибка обновления товара" });
      return false;
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  // DELETE: удаление продукта
  const deleteProduct = async (id: number): Promise<boolean> => {
    dispatch({ type: "SET_LOADING", payload: true });

    if (!remoteProductIds.current.has(id)) {
      dispatch({ type: "DELETE_PRODUCT", payload: id });
      dispatch({ type: "SET_LOADING", payload: false });
      return true;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        dispatch({ type: "DELETE_PRODUCT", payload: id });
        return true;
      }
      return false;
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Ошибка удаления товара" });
      return false;
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  return (
    <ProductContext.Provider
      value={{
        ...state,
        fetchProducts,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

// Хук для использования ProductContext
export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used within ProductProvider");
  }
  return context;
};