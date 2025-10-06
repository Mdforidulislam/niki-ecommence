import { Router } from "express";
import { OrderDetailsControllers } from "./orderDetails.controller";
import auth from "../../middlewares/auth";
import { UserRole } from "@prisma/client";
import { upload } from "../../../helpars/fileUploader";
import { parseBodyData } from "../../middlewares/parseBodyData";
import validateRequest from "../../middlewares/validateRequest";
import { OrderDetailsValidations } from "./orderDetails.validation";

const router = Router();

router
	.route("/")
	.post(
		auth(UserRole.USER,UserRole.ADMIN, UserRole.SALES),
		// upload.single("image"),
		// parseBodyData,
		// validateRequest(OrderDetailsValidations.createOrderDetailsSchema),
		OrderDetailsControllers.createOrderDetails
	)
	.get(auth(UserRole.ADMIN, UserRole.SALES, UserRole.USER), OrderDetailsControllers.getOrderDetailss)

router
    .route("/cancel/:id")
	.get(auth(UserRole.ADMIN, UserRole.SALES, UserRole.USER), 
	 OrderDetailsControllers.getOrderDetailsByCancelation)

router
	.route("/:id")
	.get(OrderDetailsControllers.getOrderDetailsById)
	.put(
		auth(UserRole.ADMIN, UserRole.SALES, UserRole.USER),
		// upload.single("image"),
		// parseBodyData,
		// validateRequest(OrderDetailsValidations.updateOrderDetailsSchema),
		OrderDetailsControllers.updateOrderDetails
	)
	.delete(OrderDetailsControllers.deleteOrderDetails);



export const OrderDetailsRoutes = router;
