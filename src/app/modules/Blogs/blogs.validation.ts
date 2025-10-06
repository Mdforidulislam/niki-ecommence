import { z } from "zod";

const createBlogsSchema = z.object({
  title: z.string().min(1, { message: "Blog title is required" }),
  description: z.string().min(1, { message: "Blog description is required" }),
});
const updateBlogsSchema = z.object({});

export const BlogsValidations = {
  createBlogsSchema,
  updateBlogsSchema,
};
