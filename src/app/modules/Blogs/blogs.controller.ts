import httpStatus from "http-status";
import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import { BlogsServices } from "./blogs.service";

const createBlogs = catchAsync(async (req, res) => {
  const result = await BlogsServices.createBlogs(req);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Blogs created successfully",
    data: result,
  });
});
const getBlogss = catchAsync(async (req, res) => {
  const result = await BlogsServices.getBlogss(req);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Blogss retrieved successfully",
    data: result.data,
    meta: result.meta,
  });
});

const getBlogsById = catchAsync(async (req, res) => {
  const result = await BlogsServices.getBlogsById(req.params.id);
  const isOk = result ? true : false;
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Blogs retrieved successfully",
    data: result,
  });
});

const updateBlogs = catchAsync(async (req, res) => {
  const result = await BlogsServices.updateBlogs(req);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Blogs updated successfully",
    data: result,
  });
});

const deleteBlogs = catchAsync(async (req, res) => {
  await BlogsServices.deleteBlogs(req);
  sendResponse(res, {
    statusCode: httpStatus.NO_CONTENT,
    success: true,
    message: "Blogs deleted successfully",
    data: null,
  });
});

export const BlogsControllers = {
  getBlogss,
  getBlogsById,
  updateBlogs,
  deleteBlogs,
  createBlogs,
};
