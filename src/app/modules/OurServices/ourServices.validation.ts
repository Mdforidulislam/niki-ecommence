import { z } from "zod";

const createOurServicesSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  description: z.string().min(1, { message: "Description is required" }),
});
const updateOurServicesSchema = z.object({
  // name: z.string().min(1, { message: "Name is required" }),
  // description: z.string().min(1, { message: "Description is required" }),
});

export const OurServicesValidations = {
  createOurServicesSchema,
  updateOurServicesSchema,
};
