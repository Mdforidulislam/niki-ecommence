import { Request } from "express";
import prisma from "../../../shared/prisma";
import QueryBuilder from "../../../utils/queryBuilder";

import config from "../../../config";
import httpStatus from "http-status";
import ApiError from "../../../errors/ApiErrors";

import {
  subCategoryFilterFields,
  subCategoryInclude,
  subCategoryNestedFilters,
  subCategoryRangeFilter,
  subCategorySearchFields,
} from "./subCategory.constant";

const createSubCategory = async (req: Request) => {
  const payload = req.body;
  if (!req.body.categoryId) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Category id is required");
  }

  const category = await prisma.category.findUnique({
    where: { id: req.body.categoryId },
  });
  if (!category) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      `Category not found with this id: ${req.body.categoryId}`
    );
  }

  const subCategory = await prisma.subCategory.create({
    data: payload,
    include: {
      category: {
        select: {
          id: true,
          categoryName: true,
        },
      },
    },
  });

  return subCategory;
};

const getSubCategorys = async (req: Request) => {
  const queryBuilder = new QueryBuilder(req.query, prisma.subCategory);
  const results = await queryBuilder
    .filter(subCategoryFilterFields)
    .search(subCategorySearchFields)
    .nestedFilter(subCategoryNestedFilters)
    .sort()
    .paginate()
    .include(subCategoryInclude)
    .fields()
    .filterByRange(subCategoryRangeFilter)
    .execute();

  const meta = await queryBuilder.countTotal();
  return { data: results, meta };
};

const getSubCategoryById = async (id: string) => {
  return prisma.subCategory.findUnique({ where: { id } });
};

const updateSubCategory = async (req: Request) => {
  const { id } = req.params;
  const data = req.body;

  const existing = await prisma.subCategory.findUnique({ where: { id } });
  if (!existing) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      `SubCategory not found with this id: ${id}`
    );
  }

  return prisma.subCategory.update({
    where: { id },
    data: {
      ...data,
    },
  });
};

const deleteSubCategory = async (req: Request) => {
  await prisma.subCategory.delete({ where: { id: req.params.id } });
};

export const SubCategoryServices = {
  getSubCategorys,
  getSubCategoryById,
  updateSubCategory,
  deleteSubCategory,
  createSubCategory,
};
