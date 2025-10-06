import { Router } from "express";
import { CategoryControllers } from "./category.controller";
import auth from "../../middlewares/auth";
import { UserRole } from "@prisma/client";
import { upload } from "../../../helpars/fileUploader";
import { parseBodyData } from "../../middlewares/parseBodyData";
import validateRequest from "../../middlewares/validateRequest";
import { CategoryValidations } from "./category.validation";

const router = Router();

router
  .route("/")
  .post(
    auth("ADMIN"),
    parseBodyData,
    validateRequest(CategoryValidations.createCategorySchema),
    CategoryControllers.createCategory
  )
  .get(CategoryControllers.getCategorys);

router.get("/categorybybrand", CategoryControllers.getCategoryByBrand);

router
  .route("/:id")
  .get(CategoryControllers.getCategoryById)
  .put(
    parseBodyData,
    validateRequest(CategoryValidations.updateCategorySchema),
    CategoryControllers.updateCategory
  )
  .delete(CategoryControllers.deleteCategory);

router.get(
  "/:categoryId/subcategories",
  CategoryControllers.getSubcategoriesByCategory
);

export const CategoryRoutes = router;
