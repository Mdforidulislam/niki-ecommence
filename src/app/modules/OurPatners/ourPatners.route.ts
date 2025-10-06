import { Router } from "express";
import { OurPatnersControllers } from "./ourPatners.controller";
import auth from "../../middlewares/auth";
import { UserRole } from "@prisma/client";
import { upload } from "../../../helpars/fileUploader";
import { parseBodyData } from "../../middlewares/parseBodyData";
import validateRequest from "../../middlewares/validateRequest";
import { OurPatnersValidations } from "./ourPatners.validation";

const router = Router();

router
	.route("/")
	.post(
		auth("ADMIN"),
		upload.single("image"),
		parseBodyData,
		// validateRequest(OurPatnersValidations.createOurPatnersSchema),
		OurPatnersControllers.createOurPatners
	)
	.get(OurPatnersControllers.getOurPatnerss);
// ts
router
	.route("/:id")
	.get(OurPatnersControllers.getOurPatnersById)
	.put(
		auth("ADMIN"),
		upload.single("image"),
		parseBodyData,
		validateRequest(OurPatnersValidations.updateOurPatnersSchema),
		OurPatnersControllers.updateOurPatners
	)
	.delete(OurPatnersControllers.deleteOurPatners);

export const OurPatnersRoutes = router;
