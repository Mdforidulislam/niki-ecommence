import { Router } from "express";
import { ManualInvoiceControllers } from "./manualInvoice.controller";
import auth from "../../middlewares/auth";
import { UserRole } from "@prisma/client";
import { upload } from "../../../helpars/fileUploader";
import { parseBodyData } from "../../middlewares/parseBodyData";
import validateRequest from "../../middlewares/validateRequest";
import { ManualInvoiceValidations } from "./manualInvoice.validation";

const router = Router();

router.route("/")
 	.post(
		auth(UserRole.USER,UserRole.ADMIN, UserRole.SALES),
		// upload.single("image"),
		// parseBodyData,
		// validateRequest(ManualInvoiceValidations.createManualInvoiceSchema),
		ManualInvoiceControllers.createManualInvoice
	)
  .get(ManualInvoiceControllers.getManualInvoices);

router
	.route("/:id")
	.get(ManualInvoiceControllers.getManualInvoiceById)
	.put(
		auth("-----"),
		upload.single("image"),
		parseBodyData,
		// validateRequest(ManualInvoiceValidations.updateManualInvoiceSchema),
	    ManualInvoiceControllers.updateManualInvoice)
	.delete(ManualInvoiceControllers.deleteManualInvoice);

export const ManualInvoiceRoutes = router;