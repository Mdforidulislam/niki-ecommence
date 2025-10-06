import httpStatus from "http-status";
import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import { OurPatnersServices } from "./ourPatners.service";

const createOurPatners = catchAsync(async (req, res) => {
  const result = await OurPatnersServices.createOurPatners(req);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "OurPatners created successfully",
    data: result,
  });
});


const getOurPatnerss = catchAsync(async (req, res) => {
  const result = await OurPatnersServices.getOurPatnerss(req);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "OurPatnerss retrieved successfully",
    data: result.data,
    meta: result.meta,
  });
});

const getOurPatnersById = catchAsync(async (req, res) => {
  const result = await OurPatnersServices.getOurPatnersById(req.params.id);
  const isOk = result ? true : false;
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: isOk
      ? "OurPatners retrieved successfully"
      : "OurPatner not found with that Id",
    data: isOk ? result : null,
  });
});

const updateOurPatners = catchAsync(async (req, res) => {
  const result = await OurPatnersServices.updateOurPatners(req);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "OurPatners updated successfully",
    data: result,
  });
});

const deleteOurPatners = catchAsync(async (req, res) => {
  await OurPatnersServices.deleteOurPatners(req);
  sendResponse(res, {
    statusCode: httpStatus.NO_CONTENT,
    success: true,
    message: "OurPatners deleted successfully",
    data: null,
  });
});

export const OurPatnersControllers = {
  getOurPatnerss,
  getOurPatnersById,
  updateOurPatners,
  deleteOurPatners,
  createOurPatners,
};
