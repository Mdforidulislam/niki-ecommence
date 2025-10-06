import { Router } from "express";
import { ProductsControllers } from "./products.controller";
import auth from "../../middlewares/auth";
import { upload } from "../../../helpars/fileUploader";
import { parseBodyData } from "../../middlewares/parseBodyData";


const router = Router();

router
  .route("/")
  .post(
    auth("ADMIN"),
    upload.fields([
      { name: "images", maxCount: 5 },
      { name: "video", maxCount: 1 },
    ]),
    parseBodyData,
    // validateRequest(ProductsValidations.createProductsSchema),
    ProductsControllers.createProducts
  )
  .get(ProductsControllers.getProductss);

router.route("/home").get(ProductsControllers.getProductHomePage);

router
  .route("/:id")
  .get(ProductsControllers.getProductsById)
  .put(
    auth("ADMIN"),
    upload.fields([
      { name: "images", maxCount: 5 },
      { name: "video", maxCount: 1 },
    ]),
    parseBodyData,
    // validateRequest(ProductsValidations.updateProductsSchema),
    ProductsControllers.updateProducts
  )
  .delete(auth("ADMIN"), ProductsControllers.deleteProducts);

export const ProductsRoutes = router;
