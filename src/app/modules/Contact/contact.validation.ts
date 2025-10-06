import { z } from "zod";

const createContactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email format").optional(),
  phone: z.string().nonempty("Phone number is required"),
  description: z.string().nonempty("Description is required"),
});
const updateContactSchema = z.object({});

export const ContactValidations = {
  createContactSchema,
  updateContactSchema,
};
