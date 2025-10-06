import { Router } from "express";
import { SubCategoryControllers } from "./subCategory.controller";
import auth from "../../middlewares/auth";
import { UserRole } from "@prisma/client";
import { upload } from "../../../helpars/fileUploader";
import { parseBodyData } from "../../middlewares/parseBodyData";
import validateRequest from "../../middlewares/validateRequest";
import { SubCategoryValidations } from "./subCategory.validation";

const router = Router();

router
  .route("/")
  .post(
    auth("ADMIN"),
    parseBodyData,
    validateRequest(SubCategoryValidations.createSubCategorySchema),
    SubCategoryControllers.createSubCategory
  )
  .get(SubCategoryControllers.getSubCategorys);

router
  .route("/:id")
  .get(SubCategoryControllers.getSubCategoryById)
  .put(
    auth("ADMIN"),
    parseBodyData,
    validateRequest(SubCategoryValidations.updateSubCategorySchema),
    SubCategoryControllers.updateSubCategory
  )
  .delete(SubCategoryControllers.deleteSubCategory);

export const SubCategoryRoutes = router;
