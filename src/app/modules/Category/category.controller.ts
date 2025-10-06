import httpStatus from "http-status";
import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import { CategoryServices } from "./category.service";

const createCategory = catchAsync(async (req, res) => {
  const result = await CategoryServices.createCategory(req);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Category created successfully",
    data: result,
  });
});
const getCategorys = catchAsync(async (req, res) => {
  const result = await CategoryServices.getCategorys(req);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Categorys retrieved successfully",
    data: result.data,
    meta: result.meta,
  });
});

const getCategoryById = catchAsync(async (req, res) => {
  const result = await CategoryServices.getCategoryById(req.params.id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Category retrieved successfully",
    data: result,
  });
});

const updateCategory = catchAsync(async (req, res) => {
  const result = await CategoryServices.updateCategory(req);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Category updated successfully",
    data: result,
  });
});

const deleteCategory = catchAsync(async (req, res) => {
  await CategoryServices.deleteCategory(req);
  sendResponse(res, {
    statusCode: httpStatus.NO_CONTENT,
    success: true,
    message: "Category deleted successfully",
    data: null,
  });
});

const getSubcategoriesByCategory = catchAsync(async (req, res) => {
  const result = await CategoryServices.getSubcategoriesByCategory(
    req,
    req.params.categoryId
  );
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Subcategories retrieved successfully",
    data: result,
  });
});

const getCategoryByBrand = catchAsync(async (req, res) => {
  console.log(req.query, "checking query value ");
  const result = await CategoryServices.getCategoryByBrand(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Category by brand retrieved successfully",
    data: result,
  });
});

export const CategoryControllers = {
  getCategorys,
  getCategoryById,
  updateCategory,
  deleteCategory,
  createCategory,
  getSubcategoriesByCategory,
  getCategoryByBrand,
};
