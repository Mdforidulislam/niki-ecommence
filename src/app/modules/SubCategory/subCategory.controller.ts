import httpStatus from "http-status";
import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import { SubCategoryServices } from "./subCategory.service";

const createSubCategory = catchAsync(async (req, res) => {
  const result = await SubCategoryServices.createSubCategory(req);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "SubCategory created successfully",
    data: result,
  });
});
const getSubCategorys = catchAsync(async (req, res) => {
  const result = await SubCategoryServices.getSubCategorys(req);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "SubCategorys retrieved successfully",
    data: result.data,
    meta: result.meta,
  });
});

const getSubCategoryById = catchAsync(async (req, res) => {
  const result = await SubCategoryServices.getSubCategoryById(req.params.id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "SubCategory retrieved successfully",
    data: result,
  });
});

const updateSubCategory = catchAsync(async (req, res) => {
  const result = await SubCategoryServices.updateSubCategory(req);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "SubCategory updated successfully",
    data: result,
  });
});

const deleteSubCategory = catchAsync(async (req, res) => {
  await SubCategoryServices.deleteSubCategory(req);
  sendResponse(res, {
    statusCode: httpStatus.NO_CONTENT,
    success: true,
    message: "SubCategory deleted successfully",
    data: null,
  });
});

export const SubCategoryControllers = {
  getSubCategorys,
  getSubCategoryById,
  updateSubCategory,
  deleteSubCategory,
  createSubCategory,
};
