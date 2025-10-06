import { z } from "zod";

export const createSubCategorySchema = z.object({
  categoryId: z
    .string({
      required_error: "Category ID is required",
    })
    .min(1, "Category ID cannot be empty"),

  subName: z
    .string({
      required_error: "Subcategory name is required",
    })
    .min(1, "Subcategory name cannot be empty"),
});

export const updateSubCategorySchema = z.object({
  categoryId: z
    .string()
    .regex(/^[a-f\d]{24}$/i, "Invalid MongoDB ObjectId")
    .optional(),

  subName: z.string().min(1, "Subcategory name cannot be empty").optional(),
});

export const SubCategoryValidations = {
  createSubCategorySchema,
  updateSubCategorySchema,
};
