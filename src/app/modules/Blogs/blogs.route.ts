import { Router } from "express";
import { BlogsControllers } from "./blogs.controller";
import auth from "../../middlewares/auth";
import { UserRole } from "@prisma/client";
import { upload } from "../../../helpars/fileUploader";
import { parseBodyData } from "../../middlewares/parseBodyData";
import validateRequest from "../../middlewares/validateRequest";
import { BlogsValidations } from "./blogs.validation";

const router = Router();

router
  .route("/")
  .post(
    auth("ADMIN"),
    upload.single("image"),
    parseBodyData,
    validateRequest(BlogsValidations.createBlogsSchema),
    BlogsControllers.createBlogs
  )
  .get(BlogsControllers.getBlogss);

router
  .route("/:id")
  .get(BlogsControllers.getBlogsById)
  .put(
    auth("ADMIN"),
    upload.single("image"),
    parseBodyData,
    validateRequest(BlogsValidations.updateBlogsSchema),
    BlogsControllers.updateBlogs
  )
  .delete(auth("ADMIN"), BlogsControllers.deleteBlogs);

export const BlogsRoutes = router;
