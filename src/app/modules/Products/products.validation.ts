import { z } from "zod";

const createProductsSchema = z.object({
  subCategoryId: z.string({
    required_error: "Subcategory ID is required",
  }),
  brandId: z.string({
    required_error: "Brand ID is required",
  }),
  name: z.string({
    required_error: "Product name is required",
  }),
  price: z.number({
    required_error: "Price is required",
  }),
  discount: z.number().optional(),
  packageType: z.enum(["PACK", "BOX"], {
    required_error: "Product type is required",
  }),

  quantity: z.number({
    required_error: "Quantity is required",
  }),
  productVolume: z.string({
    required_error: "Product value is required",
  }),
  janCode: z.string({
    required_error: "JAN code is required",
  }),
  country: z.string({
    required_error: "Country is required",
  }),
  make: z.string({
    required_error: "Make is required",
  }),
  maxweight: z.string({
    required_error: "Max weight is required",
  }),
  netweight: z.string({
    required_error: "Net weight is required",
  }),
  stock: z.number({
    required_error: "Stock is required",
  }),
  totalSales: z.number().optional(),
  description: z.string({
    required_error: "Description is required",
  }),
  featured: z.boolean().optional(),

  freeShipping: z.boolean().optional(),
  garantee: z.boolean().optional(),
});
const updateProductsSchema = z.object({
  subCategoryId: z.string({
    required_error: "Subcategory ID is required",
  }),
  brandId: z.string({
    required_error: "Brand ID is required",
  }),
  name: z.string({
    required_error: "Product name is required",
  }),
  price: z.number({
    required_error: "Price is required",
  }),
  discount: z.number().optional(),
  packageType: z.enum(["PACK", "BOX"], {
    required_error: "Product type is required",
  }),

  quantity: z.number({
    required_error: "Quantity is required",
  }),
  productVolume: z.string({
    required_error: "Product value is required",
  }),
  janCode: z.string({
    required_error: "JAN code is required",
  }),
  country: z.string({
    required_error: "Country is required",
  }),
  make: z.string({
    required_error: "Make is required",
  }),
  maxweight: z.string({
    required_error: "Max weight is required",
  }),
  netweight: z.string({
    required_error: "Net weight is required",
  }),
  stock: z.number({
    required_error: "Stock is required",
  }),
  totalSales: z.number().optional(),
  description: z.string({
    required_error: "Description is required",
  }),
  featured: z.boolean().optional(),

  freeShipping: z.boolean().optional(),
  garantee: z.boolean().optional(),
});

export const ProductsValidations = {
  createProductsSchema,
  updateProductsSchema,
};
