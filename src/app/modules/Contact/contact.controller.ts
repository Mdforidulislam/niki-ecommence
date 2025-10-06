import httpStatus from "http-status";
import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import { ContactServices } from "./contact.service";

const createContact = catchAsync(async (req, res) => {
	const result = await ContactServices.createContact(req);
	sendResponse(res, {
		statusCode: httpStatus.CREATED,
		success: true,
		message: "Contact created successfully",
		data: result,
	
	});
});
const getContacts = catchAsync(async (req, res) => {
	const result = await ContactServices.getContacts(req);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Contacts retrieved successfully",
		data: result.data,
		meta: result.meta,
	});
});

const getContactById = catchAsync(async (req, res) => {
	const result = await ContactServices.getContactById(req.params.id);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Contact retrieved successfully",
		data: result,
	});
});

const updateContact = catchAsync(async (req, res) => {
	const result = await ContactServices.updateContact(req);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Contact updated successfully",
		data: result,
	});
});

const deleteContact = catchAsync(async (req, res) => {
	await ContactServices.deleteContact(req);
	sendResponse(res, {
		statusCode: httpStatus.NO_CONTENT,
		success: true,
		message: "Contact deleted successfully",
		data: null,
	});
});

export const ContactControllers = {
	getContacts,
	getContactById,
	updateContact,
	deleteContact,
	createContact,
};