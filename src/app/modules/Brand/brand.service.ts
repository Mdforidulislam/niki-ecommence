import { Request } from "express";
import prisma from "../../../shared/prisma";
import QueryBuilder from "../../../utils/queryBuilder";
import {
  brandFilterFields,
  brandInclude,
  brandNestedFilters,
  brandRangeFilter,
  brandSearchFields,
} from "./brand.constant";
import config from "../../../config";
import httpStatus from "http-status";
import ApiError from "../../../errors/ApiErrors";
import { Prisma } from "@prisma/client";

const createBrand = async (req: Request) => {
  const payload = req.body;
  if (req.file?.filename) {
    payload.imageUrl = `${config.backend_url}/uploads/${req.file.filename}`;
  }

  const brand = await prisma.brand.create({ data: payload });

  return brand;
};

const getBrands = async (req: Request) => {
  const queryBuilder = new QueryBuilder(req.query, prisma.brand);
  const results = await queryBuilder
    .filter(brandFilterFields)
    .search(brandSearchFields)
    .nestedFilter(brandNestedFilters)
    .sort()
    .paginate()
    .include(brandInclude)
    .fields()
    .filterByRange(brandRangeFilter)
    .execute();

  const meta = await queryBuilder.countTotal();
  return { data: results, meta };
};

const getBrandById = async (id: string) => {
  return prisma.brand.findUnique({ where: { id } });
};

const updateBrand = async (req: Request) => {
  const { id } = req.params;
  const data = req.body;

  if (req.file?.filename) {
    data.imageUrl = `${config.backend_url}/uploads/${req.file.filename}`;
  }

  const whereClause: Prisma.BrandWhereUniqueInput = {
    id,
  };

  const existing = await prisma.brand.findUnique({ where: whereClause });
  if (!existing) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      `Brand not found with this id: ${id}`
    );
  }

  console.log("Updating brand with data:", data);

  return prisma.brand.update({
    where: whereClause,
    data: {
      ...data,
    },
  });
};

const deleteBrand = async (req: Request) => {
  await prisma.brand.delete({ where: { id: req.params.id } });
};

export const BrandServices = {
  getBrands,
  getBrandById,
  updateBrand,
  deleteBrand,
  createBrand,
};
