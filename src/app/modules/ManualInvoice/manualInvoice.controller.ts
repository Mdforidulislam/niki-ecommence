import httpStatus from "http-status";
import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import { ManualInvoiceServices } from "./manualInvoice.service";

const createManualInvoice = catchAsync(async (req, res) => {
	const result = await ManualInvoiceServices.createManualInvoice(req);
	sendResponse(res, {
		statusCode: httpStatus.CREATED,
		success: true,
		message: "ManualInvoice created successfully",
		data: result,
	
	});
});

const getManualInvoices = catchAsync(async (req, res) => {
	const result = await ManualInvoiceServices.getManualInvoices(req);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "ManualInvoices retrieved successfully",
		data: result
	});
});

const getManualInvoiceById = catchAsync(async (req, res) => {
	const result = await ManualInvoiceServices.getManualInvoiceById(req.params.id);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "ManualInvoice retrieved successfully",
		data: result,
	});
});

const updateManualInvoice = catchAsync(async (req, res) => {
	const result = await ManualInvoiceServices.updateManualInvoice(req);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "ManualInvoice updated successfully",
		data: result,
	});
});

const deleteManualInvoice = catchAsync(async (req, res) => {
	await ManualInvoiceServices.deleteManualInvoice(req);
	sendResponse(res, {
		statusCode: httpStatus.NO_CONTENT,
		success: true,
		message: "ManualInvoice deleted successfully",
		data: null,
	});
});

export const ManualInvoiceControllers = {
	getManualInvoices,
	getManualInvoiceById,
	updateManualInvoice,
	deleteManualInvoice,
	createManualInvoice,
};