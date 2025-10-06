import httpStatus from "http-status";
import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import { ProductsServices } from "./products.service";

const createProducts = catchAsync(async (req, res) => {
  const result = await ProductsServices.createProducts(req);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Products created successfully",
    data: result,
  });
});
const getProductss = catchAsync(async (req, res) => {
  const result = await ProductsServices.getProductss(req);
  const isOk = result ? true : false;
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: isOk ? true : false,
    message: isOk ? "Productss retrieved successfully" : "Productss not found",
    data: result.data,
    meta: result.meta,
  });
});

const getProductsById = catchAsync(async (req, res) => {
  const result = await ProductsServices.getProductsById(req.params.id);
  const isOk = result ? true : false;
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: isOk ? true : false,
    message: isOk ? "Products retrieved successfully" : "Products not found",
    data: isOk ? result : [],
  });
});

const updateProducts = catchAsync(async (req, res) => {
  const result = await ProductsServices.updateProducts(req);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Products updated successfully",
    data: result,
  });
});

const deleteProducts = catchAsync(async (req, res) => {
  await ProductsServices.deleteProducts(req);
  sendResponse(res, {
    statusCode: httpStatus.NO_CONTENT,
    success: true,
    message: "Products deleted successfully",
    data: null,
  });
});

const getProductHomePage = catchAsync(async (req, res) => {
  const result = await ProductsServices.getProductHomePage(req);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Product retrieved successfully",
    data: result,
  });
});

export const ProductsControllers = {
  getProductss,
  getProductsById,
  updateProducts,
  deleteProducts,
  createProducts,
  getProductHomePage,
};
