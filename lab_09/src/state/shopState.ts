import { atom, selector, selectorFamily } from "recoil";
import type { Product } from "../types/product.types";
import { localStorageEffect } from "./recoilStorage";

export type CartItem = {
  id: number;
  quantity: number;
};

export type CartProduct = {
  product: Product;
  quantity: number;
};

export const favoritesState = atom<number[]>({
  key: "favoritesState",
  default: [],
  effects_UNSTABLE: [localStorageEffect<number[]>("lab09-favorites")],
});

export const cartState = atom<CartItem[]>({
  key: "cartState",
  default: [],
  effects_UNSTABLE: [localStorageEffect<CartItem[]>("lab09-cart")],
});

export const cartCountState = selector<number>({
  key: "cartCountState",
  get: ({ get }) => get(cartState).reduce((count, item) => count + item.quantity, 0),
});

export const cartProductsSelector = selectorFamily<CartProduct[], Product[]>({
  key: "cartProductsSelector",
  get:
    (products) =>
    ({ get }) => {
      const productsById = new Map(products.map((product) => [product.id, product]));

      return get(cartState)
        .map((item) => {
          const product = productsById.get(item.id);
          return product ? { product, quantity: item.quantity } : null;
        })
        .filter((item): item is CartProduct => item !== null);
    },
});
