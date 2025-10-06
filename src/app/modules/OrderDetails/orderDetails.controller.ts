import httpStatus from "http-status";
import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import { OrderDetailsServices } from "./orderDetails.service";

const createOrderDetails = catchAsync(async (req, res) => {
	const result = await OrderDetailsServices.createOrderDetails(req);
	sendResponse(res, {
		statusCode: httpStatus.CREATED,
		success: true,
		message: "OrderDetails created successfully",
		data: result,
	
	});
});
const getOrderDetailss = catchAsync(async (req, res) => {
	const result = await OrderDetailsServices.getOrderDetailss(req);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "OrderDetailss retrieved successfully",
		data: result
	});
});

const getOrderDetailsById = catchAsync(async (req, res) => {
	const result = await OrderDetailsServices.getOrderDetailsById(req.params.id);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "OrderDetails retrieved successfully",
		data: result,
	});
});

const getOrderDetailsByCancelation = catchAsync(async (req,res) => {
	const result = await OrderDetailsServices.getOrderDetailsByCancelation(req);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "OrderDetails successfully cancel successfully",
		data: result,
	});
});

const updateOrderDetails = catchAsync(async (req, res) => {
	const result = await OrderDetailsServices.updateOrderDetails(req);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "OrderDetails updated successfully",
		data: result,
	});
});

const deleteOrderDetails = catchAsync(async (req, res) => {
	await OrderDetailsServices.deleteOrderDetails(req);
	sendResponse(res, {
		statusCode: httpStatus.NO_CONTENT,
		success: true,
		message: "OrderDetails deleted successfully",
		data: null,
	});
});

export const OrderDetailsControllers = {
	getOrderDetailss,
	getOrderDetailsById,
	updateOrderDetails,
	deleteOrderDetails,
	createOrderDetails,
	getOrderDetailsByCancelation
};