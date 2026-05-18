import { z } from "zod";

// Zod схема продукта (Single Source of Truth)
export const ProductSchema = z.object({
  id: z.number().int("ID должен быть целым числом").positive("ID должен быть положительным"),
  title: z.string().min(3, "Название должно содержать минимум 3 символа"),
  price: z.number().positive("Цена должна быть больше 0"),
  category: z.string().min(1, "Категория не может быть пустой").optional(),
});

// Для создания — с id
export const ProductCreateSchema = ProductSchema;

// Для обновления — без id
export const ProductUpdateSchema = ProductSchema.omit({ id: true });

// Тип продукта, выведенный из схемы
export type Product = z.infer<typeof ProductSchema>;

// Тип для создания (с id)
export type ProductCreateInput = z.infer<typeof ProductCreateSchema>;

// Тип для обновления (без id)
export type ProductUpdateInput = z.infer<typeof ProductUpdateSchema>;