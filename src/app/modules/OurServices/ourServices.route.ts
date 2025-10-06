import { Router } from "express";
import { OurServicesControllers } from "./ourServices.controller";
import auth from "../../middlewares/auth";
import { UserRole } from "@prisma/client";
import { upload } from "../../../helpars/fileUploader";
import { parseBodyData } from "../../middlewares/parseBodyData";
import validateRequest from "../../middlewares/validateRequest";
import { OurServicesValidations } from "./ourServices.validation";

const router = Router();

router
  .route("/")
  .post(
    auth("ADMIN"),
    parseBodyData,
    validateRequest(OurServicesValidations.createOurServicesSchema),
    OurServicesControllers.createOurServices
  )
  .get(OurServicesControllers.getOurServicess);

router
  .route("/:id")
  .get(OurServicesControllers.getOurServicesById)
  .put(
    auth("ADMIN"),
    upload.single("image"),
    parseBodyData,
    validateRequest(OurServicesValidations.updateOurServicesSchema),
    OurServicesControllers.updateOurServices
  )
  .delete(OurServicesControllers.deleteOurServices);

export const OurServicesRoutes = router;
