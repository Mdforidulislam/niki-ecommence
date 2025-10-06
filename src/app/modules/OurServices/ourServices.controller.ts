import httpStatus from "http-status";
import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import { OurServicesServices } from "./ourServices.service";

const createOurServices = catchAsync(async (req, res) => {
  const result = await OurServicesServices.createOurServices(req);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "OurServices created successfully",
    data: result,
  });
});
const getOurServicess = catchAsync(async (req, res) => {
  const result = await OurServicesServices.getOurServicess(req);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "OurServicess retrieved successfully",
    data: result.data,
    meta: result.meta,
  });
});

const getOurServicesById = catchAsync(async (req, res) => {
  const result = await OurServicesServices.getOurServicesById(req.params.id);
  const isOk = result ? true : false;
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: isOk ? true : false,
    message: isOk
      ? "OurServices retrieved successfully"
      : "Failed to retrieve OurServices",
    data: isOk ? result : null,
  });
});

const updateOurServices = catchAsync(async (req, res) => {
  const result = await OurServicesServices.updateOurServices(req);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "OurServices updated successfully",
    data: result,
  });
});

const deleteOurServices = catchAsync(async (req, res) => {
  await OurServicesServices.deleteOurServices(req);
  sendResponse(res, {
    statusCode: httpStatus.NO_CONTENT,
    success: true,
    message: "OurServices deleted successfully",
    data: null,
  });
});

export const OurServicesControllers = {
  getOurServicess,
  getOurServicesById,
  updateOurServices,
  deleteOurServices,
  createOurServices,
};
