import { Router } from "express";
import { ReviewControllers } from "./review.controller";
import auth from "../../middlewares/auth";
import { UserRole } from "@prisma/client";
import { upload } from "../../../helpars/fileUploader";
import { parseBodyData } from "../../middlewares/parseBodyData";
import validateRequest from "../../middlewares/validateRequest";
import { ReviewValidations } from "./review.validation";

const router = Router();

router.get("/",auth(UserRole.ADMIN, UserRole.USER), ReviewControllers.getReviews);

router
  .route("/:id")
  .post(
    auth(UserRole.USER),
    upload.single("image"),
    parseBodyData,
    validateRequest(ReviewValidations.createReviewSchema),
    ReviewControllers.createReview
  )
  .get(ReviewControllers.getReviewsByProductId);

router
  .route("/:id")
  .get(ReviewControllers.getReviewById)
  .patch(
    auth("USER"),
    upload.single("image"),
    parseBodyData,
    validateRequest(ReviewValidations.updateReviewSchema),
    ReviewControllers.updateReview
  )
  .delete(ReviewControllers.deleteReview);

export const ReviewRoutes = router;
