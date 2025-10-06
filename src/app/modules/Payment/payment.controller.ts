import httpStatus from "http-status";
import { Request,Response } from "express";
import {PaymentStatus} from "@prisma/client"
import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import { PaymentServices } from "./payment.service";
import stripe from "../../../helpars/stripe/stripe";
import config from "../../../config";
import prisma from "../../../shared/prisma";
import Stripe from "stripe";
import generatePDF from "../../../utils/order.invoice";
import { sendEmail } from "../../../helpars/emailSender/brevo.config";
import fs from "fs";
import path from "path";
import { ORDER_CONFIRMATION_TEMPLATE } from "../../../helpars/emailSender/emailTemplates";


const createPayment = catchAsync(async (req, res) => {
	const result = await PaymentServices.createPayment(req);
	sendResponse(res, {
		statusCode: httpStatus.CREATED,
		success: true,
		message: "Payment created successfully",
		data: result,
	
	});
});


const getPayments = catchAsync(async (req, res) => {
	const result = await PaymentServices.getPayments(req);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Payments retrieved successfully",
		data: result.data,
		meta: result.meta,
	});
});

const getPaymentById = catchAsync(async (req, res) => {
	const result = await PaymentServices.getPaymentById(req.params.id);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Payment retrieved successfully",
		data: result,
	});
});

const updatePayment = catchAsync(async (req, res) => {
	const result = await PaymentServices.updatePayment(req);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Payment updated successfully",
		data: result,
	});
});

const deletePayment = catchAsync(async (req, res) => {
	await PaymentServices.deletePayment(req);
	sendResponse(res, {
		statusCode: httpStatus.NO_CONTENT,
		success: true,
		message: "Payment deleted successfully",
		data: null,
	});
});

const paypalCaptureOrder = catchAsync(async (req, res) => {
  const result = await PaymentServices.paypalCaptureOrder(req);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Order captured successfully",
    data: result,
  });
});

const getingPaypalOrder = catchAsync(async (req, res) => {
  const result = await PaymentServices.getingPaymentFromPaypal(req);
  sendResponse(res, {
	statusCode: httpStatus.OK,
	success: true,
	message: "Order captured successfully",
	data: result,
  });
});

// const webhookSecret = "whsec_2f6792e6ec38c09fea59f016e98f6262c8bcd5a2052c31c7b85639f0a55f8d98";
// export const hanldeEventWebhook = catchAsync(async (req: Request, res: Response) => {
//   const sig = req.headers["stripe-signature"];
//   if (!sig) {
//     return res.status(400).send("Webhook Error: Missing stripe-signature header");
//   }

//   let event;

//   try {
//     event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
//   } catch (err: any) {
//     console.error("Webhook signature verification failed:", err.message);
//     return res.status(400).send(`Webhook Error: ${err.message}`);
//   }

//   const eventType = event.type;
//   const eventObject = event.data.object;     

//   const filePath = path.resolve(__dirname,'../../../../uploads/invoice.pdf');
//   const pdfBuffer =  fs.readFileSync(filePath);
//   const base64String = pdfBuffer.toString('base64');

//   const paymentIntent = eventObject as Stripe.PaymentIntent;
//   try {
//         switch (eventType) {

//           case "checkout.session.completed": {

//             const paymentIntent = eventObject as Stripe.PaymentIntent;
//             const orderId = paymentIntent.metadata?.orderId;

//             if (!orderId) break;

//             const order = await prisma.orderDetails.findFirst({ 
//               where: { orderId },
//               include:{
//                 ProductsItem: true
//               }
//             });

//             if (!order) {
//               console.warn(`No order found for orderId: ${orderId}`);
//               break;
//             }

//             // Update payment status to COMPLETED
//             const payment = await prisma.payment.findFirst({ where: { orderId } });

//             if (payment) {
//               await prisma.payment.update({
//                 where: { id: payment.id },
//                 data: { status: "COMPLETED" as PaymentStatus },
//               });
//               console.log(`Payment status for order ${orderId} updated to COMPLETED`);
//             }

//             // const paymentReseponse = {
//             //    totalBoxes : order.ProductsItem.reduce((total, item) => total + item.quantity, 0),
//             //    totalPieces: order.ProductsItem.reduce((total, item) => total + item.quantity, 0),
//             //    subtotal: order.ProductsItem.reduce((total, item) => total + item.quantity * item.price, 0),
//             //    tax: order.ProductsItem.map((item: any) =>{
//             //       return item.price * 0.08; // Assuming 8% tax rate
//             //     } ).reduce((total, tax) => total + tax, 0),
//             //    total: order.ProductsItem.reduce((total, item) => total + item.quantity * item.price, 0) + order.ProductsItem.map((item: any) =>{
//             //       return item.price * 0.08; // Assuming 8% tax rate
//             //     } ).reduce((total, tax) => total + tax, 0)
//             // };            

//             // if (paymentReseponse) {

//             //   await prisma.payment.update({
//             //     where: { id: payment.id },
//             //     data: {
//             //       totalBoxes: paymentReseponse.totalBoxes,
//             //       totalPieces: paymentReseponse.totalPieces,
//             //       subtotal: paymentReseponse.subtotal,
//             //       tax: paymentReseponse.tax,
//             //       total: paymentReseponse.total
//             //     },  
//             //     include: {
//             //       ProductsItem: true    
//             // }
//             //    })

//             // }

//           // Generate PDF Invoice
//             await generatePDF({
//               items: [
//                 {
//                   date: "2025/05/28",
//                   orderId: "81000007",
//                   productName: "Wakouji Herb Tea (24x310ml)",
//                   janCode: "98260011159852",
//                   expiry: "2027/06/18",
//                   boxes: 19,
//                   pieces: 456,
//                   unit: "Cans",
//                   unitPrice: "¥65.00",
//                   amount: "¥65.00",
//                 },
//                 {
//                   date: "2025/05/28",
//                   orderId: "81000008",
//                   productName: "Wakouji Herb Tea (24x310ml)",
//                   janCode: "98260011159852",
//                   expiry: "2027/06/18",
//                   boxes: 19,
//                   pieces: 456,
//                   unit: "Cans",
//                   unitPrice: "¥65.00",
//                   amount: "¥65.00",
//                 },
//               ],
//               totalBoxes: 133,
//               totalPieces: 3192,
//               subtotal: "¥355,680",
//               tax: "¥28,454",
//               total: "¥384,134",
//             },
//             {
//               orderId: paymentIntent.metadata.orderId,
//               orderKey: paymentIntent.metadata.orderKey
//             }
//           );

//           const paymentRese = await prisma.payment.findFirst({where: {orderId: paymentIntent.metadata.orderId}});

//           const paymentInvoiceConetnt = ORDER_CONFIRMATION_TEMPLATE
//           .replace(/{order_id}/g, paymentIntent.metadata.orderId)
//           .replace(/{invoiceUrl}/g, `${paymentRese?.invoiceUrl}`)
//           .replace(/{email}/g, paymentIntent.metadata.userEmail || "customer@example.com")
//           .replace(/{amount}/g, (paymentIntent.amount / 100).toFixed(2))

//           //  Sending pdf to User 
//            const repsonse =  await sendEmail(
//             [{email: "smtbackend103@gmail.com"}],
//             "Invoice for order " + paymentIntent.metadata.orderId,
//             paymentInvoiceConetnt
//           );

//             break;    
//           }

//           case "payment_intent.payment_failed": {
//             const orderId = paymentIntent.metadata?.orderId;

//             if (!orderId) break;

//             const payment = await prisma.payment.findFirst({
//               where: { orderId },
//             });

//             if (payment) {

//               await prisma.payment.update({
//                 where: { id: payment.id },
//                 data: { status: "FAILED" },
//               });

//               console.log(`Payment status for order ${orderId} updated to FAILED`);
//             } else {
//               console.warn(`No payment record found for failed orderId: ${orderId}`);
//             }

//             break;
//           }

//           case "payment_method.attached": {
//             const paymentMethod = eventObject as Stripe.PaymentMethod;
//             console.log(`💳 Payment method ${paymentMethod.id} attached`);
//             break;
//           }

//           default: {
//             console.log(`ℹUnhandled event type: ${eventType}`);
//             break;
//           }
//         }

//     res.status(200).json({ received: true });
//   } catch (error: any) {
//     console.error("🔥 Error processing Stripe webhook:", error);
//     res.status(500).send("Internal Server Error");
//   }
// });


const getPaymentsByUser = catchAsync(async (req, res) => {
  const result = await PaymentServices.getPaymentsByUser(req);
  const isOk = result ? true : false;
  sendResponse(res, {
    statusCode: isOk? httpStatus.OK : httpStatus.NOT_FOUND,
    success: isOk? true: false,
    message: isOk? "Payment retrieved successfully" : "Payment not found",
    data: isOk? result: [],
  });
});

export const PaymentControllers = {
	getPayments,
	getPaymentById,
	updatePayment,
	deletePayment,
	createPayment,
	// hanldeEventWebhook,
	getPaymentsByUser,
	paypalCaptureOrder,
	getingPaypalOrder
};