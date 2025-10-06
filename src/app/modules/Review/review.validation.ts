import { z } from "zod";

const createReviewSchema = z.object({
  review: z.string().min(1, "Review content is required"),
  image: z.string().url("Invalid image URL").optional(),
  rating: z.number().min(1).max(5),
});
const updateReviewSchema = z.object({
  review: z.string().min(1, "Review content is required"),
  image: z.string().url("Invalid image URL").optional(),
  rating: z.number().min(1).max(5),
});

export const ReviewValidations = {
  createReviewSchema,
  updateReviewSchema,
};
