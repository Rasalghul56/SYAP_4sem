import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Product, ProductCreateInput, ProductUpdateInput } from "../types/product.types";
import {
  addProduct,
  deleteProduct,
  fetchProduct,
  fetchProducts,
  updateProduct,
} from "../api/products";

export const productsQueryKey = ["products"] as const;

export const productQueryOptions = {
  staleTime: 60_000,
  gcTime: 300_000,
};

export const useProductsQuery = (category?: string, query?: string) => {
  return useQuery({
    queryKey: [...productsQueryKey, { category: category ?? null, query: query ?? null }],
    queryFn: () => fetchProducts(category, query),
    ...productQueryOptions,
  });
};

export const useProductQuery = (id: number) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProduct(id),
    enabled: Number.isFinite(id),
    ...productQueryOptions,
  });
};

export const useAddProductMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (product: ProductCreateInput) => addProduct(product),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productsQueryKey });
    },
  });
};

export const useUpdateProductMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, product }: { id: number; product: ProductUpdateInput }) =>
      updateProduct({ id, product }),
    onSuccess: (product) => {
      queryClient.setQueryData(["product", product.id], product);
      queryClient.invalidateQueries({ queryKey: productsQueryKey });
    },
  });
};

export const useDeleteProductMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteProduct(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: productsQueryKey });

      const previousProducts = queryClient.getQueriesData<Product[]>({ queryKey: productsQueryKey });
      queryClient.setQueriesData<Product[]>({ queryKey: productsQueryKey }, (products) =>
        products?.filter((product) => product.id !== id),
      );

      return { previousProducts };
    },
    onError: (_error, _id, context) => {
      context?.previousProducts.forEach(([queryKey, products]) => {
        queryClient.setQueryData(queryKey, products);
      });
    },
    onSuccess: (_data, id) => {
      queryClient.removeQueries({ queryKey: ["product", id] });
      queryClient.invalidateQueries({ queryKey: productsQueryKey });
    },
  });
};
