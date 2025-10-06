import { z } from "zod";

const createCategorySchema = z.object({
  categoryName: z.string().min(1, { message: "Name is required" }),
});
const updateCategorySchema = z.object({
  categoryName: z.string().min(1, { message: "Name is required" }),
});

export const CategoryValidations = {
  createCategorySchema,
  updateCategorySchema,
};
