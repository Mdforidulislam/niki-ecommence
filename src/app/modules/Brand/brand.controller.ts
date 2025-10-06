import httpStatus from "http-status";
import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import { BrandServices } from "./brand.service";

const createBrand = catchAsync(async (req, res) => {
  const result = await BrandServices.createBrand(req);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Brand created successfully",
    data: result,
  });
});
const getBrands = catchAsync(async (req, res) => {
  const result = await BrandServices.getBrands(req);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Brands retrieved successfully",
    data: result.data,
    meta: result.meta,
  });
});

const getBrandById = catchAsync(async (req, res) => {
  const result = await BrandServices.getBrandById(req.params.id);
  const isOk = result ? true : false;
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: isOk ? true : false,
    message: isOk ? "Brand retrieved successfully" : "Brand not found",
    data: isOk ? result : [],
  });
});

const updateBrand = catchAsync(async (req, res) => {

  const result = await BrandServices.updateBrand(req);
  const isOk = result ? true : false;
  
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: isOk ? true : false,
    message: isOk ? "Brand updated successfully" : "Brand not found",
    data: isOk ? result : [],
  });

});

const deleteBrand = catchAsync(async (req, res) => {
  await BrandServices.deleteBrand(req);
  sendResponse(res, {
    statusCode: httpStatus.NO_CONTENT,
    success: true,
    message: "Brand deleted successfully",
    data: null,
  });
});

export const BrandControllers = {
  getBrands,
  getBrandById,
  updateBrand,
  deleteBrand,
  createBrand,
};
