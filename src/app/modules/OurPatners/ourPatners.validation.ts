import { z } from "zod";

const createOurPatnersSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  website: z.string().url({ message: "Website must be a valid URL" }),
});
const updateOurPatnersSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  website: z.string().url({ message: "Website must be a valid URL" }),
});

export const OurPatnersValidations = {
  createOurPatnersSchema,
  updateOurPatnersSchema,
};
