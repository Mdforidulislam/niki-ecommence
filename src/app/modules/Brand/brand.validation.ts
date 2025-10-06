import { z } from "zod";

const createBrandSchema = z.object({
  brandName: z.string().min(1, { message: "Name is required" }),
});
const updateBrandSchema = z.object({
  brandName: z.string().min(1, { message: "Name is required" }),
});

export const BrandValidations = {
  createBrandSchema,
  updateBrandSchema,
};
