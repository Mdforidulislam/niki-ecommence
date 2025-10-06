import express, { Application, NextFunction, Request, Response } from "express";
import httpStatus from "http-status";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";

import router from "./app/routes";
import GlobalErrorHandler from "./app/middlewares/globalErrorHandler";
import { PaymentControllers } from "./app/modules/Payment/payment.controller";

const app: Application = express();

export const corsOptions = {
	origin: [
		"*",
		"http://shokutec.jp",
		"http://209.105.231.142",
		"https://ninkipal-client.code-commando.com",
		"https://ninikipal-frontend.vercel.app",
		"http://localhost:3000",
		"http://localhost:3001",
	],
	methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
	allowedHeaders: ["Content-Type", "Authorization"],
	credentials: true,
};

// app.post(
//   "/webhook",
//   express.raw({ type: "application/json" }),
//   PaymentControllers.hanldeEventWebhook
// );

// Middleware setup
app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Route handler for the root endpoint
app.get("/", (req: Request, res: Response) => {
	res.send({
		message: "How's Project API",
	});
});


app.use("/uploads", express.static(path.join(process.cwd(), "uploads"))); 

// Setup API routes
app.use("/api/v1", router);

// Error handling middleware
app.use(GlobalErrorHandler);

// 404 Not Found handler
app.use((req: Request, res: Response, next: NextFunction) => {
	res.status(httpStatus.NOT_FOUND).json({
		success: false,
		message: "API NOT FOUND!",
		error: {
			path: req.originalUrl,
			message: "Your requested path is not found!",
		},
	});
});

export default app;
