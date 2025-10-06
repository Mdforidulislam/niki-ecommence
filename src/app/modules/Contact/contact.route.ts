import { Router } from "express";
import { ContactControllers } from "./contact.controller";
import auth from "../../middlewares/auth";
import { UserRole } from "@prisma/client";
import { upload } from "../../../helpars/fileUploader";
import { parseBodyData } from "../../middlewares/parseBodyData";
import validateRequest from "../../middlewares/validateRequest";
import { ContactValidations } from "./contact.validation";

const router = Router();

router
  .route("/")
  .post(
    parseBodyData,
    validateRequest(ContactValidations.createContactSchema),
    ContactControllers.createContact
  )
  .get(auth("ADMIN"), ContactControllers.getContacts);

router
  .route("/:id")
  .get(auth("ADMIN"), ContactControllers.getContactById)
  .put(
    auth("ADMIN"),
    parseBodyData,
    validateRequest(ContactValidations.updateContactSchema),
    ContactControllers.updateContact
  )
  .delete(auth("ADMIN"), ContactControllers.deleteContact);

export const ContactRoutes = router;
