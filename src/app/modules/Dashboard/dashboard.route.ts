import { Router } from "express";
import { DashboardControllers } from "./dashboard.controller";
import auth from "../../middlewares/auth";
import { UserRole } from "@prisma/client";
import { upload } from "../../../helpars/fileUploader";
import { parseBodyData } from "../../middlewares/parseBodyData";
import validateRequest from "../../middlewares/validateRequest";
import { DashboardValidations } from "./dashboard.validation";

const router = Router();

router
  .route("/cardAnalysis")
  .get(DashboardControllers.getDashboardCardAnalysis);

router
  .route("/graphAnalysis")
  .get(DashboardControllers.getDashboardGraphAnalysis);

export const DashboardRoutes = router;
