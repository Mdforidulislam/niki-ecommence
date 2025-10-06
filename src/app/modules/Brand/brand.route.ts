import { Router } from "express";
import { BrandControllers } from "./brand.controller";
import auth from "../../middlewares/auth";
import { parseBodyData } from "../../middlewares/parseBodyData";
import validateRequest from "../../middlewares/validateRequest";
import { BrandValidations } from "./brand.validation";
import { upload } from "../../../helpars/fileUploader";

const router = Router();

router
  .route("/")
  .post(
    auth("ADMIN"),
    upload.single("imageUrl"),
    parseBodyData,
    validateRequest(BrandValidations.createBrandSchema),
    BrandControllers.createBrand
  )
  .get(BrandControllers.getBrands);

router
  .route("/:id")
  .get(BrandControllers.getBrandById)
  .put(
    auth("ADMIN"),
    parseBodyData,
    // validateRequest(BrandValidations.updateBrandSchema),
    BrandControllers.updateBrand
  )
  .delete(BrandControllers.deleteBrand);

export const BrandRoutes = router;
