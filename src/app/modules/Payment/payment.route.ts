import { Router } from "express";
import express from "express";
import { PaymentControllers } from "./payment.controller";
import auth from "../../middlewares/auth";
import { upload } from "../../../helpars/fileUploader";
import { parseBodyData } from "../../middlewares/parseBodyData";
import validateRequest from "../../middlewares/validateRequest";
import { PaymentValidations } from "./payment.validation";

const router = Router();

// -----------------------------
// ✅ Main Payment Routes
// -----------------------------
router
  .route("/")
  .post(
    // Uncomment these lines if using auth/upload/validation
    // auth("create:payment"),
    // upload.single("image"),
    // parseBodyData,
    // validateRequest(PaymentValidations.createPaymentSchema),
    PaymentControllers.createPayment
  )
  .get(PaymentControllers.getPayments);

router.get("/current-user", auth('USER', 'ADMIN'), PaymentControllers.getPaymentsByUser);  

// for paypal payment method
router.post("/capture", auth('USER', 'ADMIN'), PaymentControllers.paypalCaptureOrder); 
router.get("/geting-payment-paypal", PaymentControllers.getingPaypalOrder);

// -----------------------------
//  Payment by ID Routes
// -----------------------------
router
  .route("/:id")
  .get(PaymentControllers.getPaymentById)
  .put(
    auth("update:payment"), // Adjust permission name if using RBAC
    upload.single("image"),
    parseBodyData,
    validateRequest(PaymentValidations.updatePaymentSchema),
    PaymentControllers.updatePayment
  )
  .delete(PaymentControllers.deletePayment);

export const PaymentRoutes = router;
