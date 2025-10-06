import httpStatus from "http-status";
import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import { DashboardServices } from "./dashboard.service";

const getDashboardCardAnalysis = catchAsync(async (req, res) => {
  const result = await DashboardServices.getDashboardCardAnalysis(req);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Dashboard card analysis retrieved successfully",
    data: result,
  });
});

const getDashboardGraphAnalysis = catchAsync(async (req, res) => {
  const result = await DashboardServices.getDashboardGraphAnalysis(req);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Dashboard graph analysis retrieved successfully",
    data: result,
  });
});

export const DashboardControllers = {
  getDashboardCardAnalysis,
  getDashboardGraphAnalysis,
};
