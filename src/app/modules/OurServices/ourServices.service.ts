import { Request } from "express";
import prisma from "../../../shared/prisma";
import QueryBuilder from "../../../utils/queryBuilder";
import {
  ourServicesFilterFields,
  ourServicesInclude,
  ourServicesNestedFilters,
  ourServicesRangeFilter,
  ourServicesSearchFields,
} from "./ourServices.constant";
import config from "../../../config";
import httpStatus from "http-status";
import ApiError from "../../../errors/ApiErrors";
import { Prisma } from "@prisma/client";

const createOurServices = async (req: Request) => {
  const payload = req.body;
  if (req.file?.filename) {
    payload.image = `${config.backend_url}/uploads/${req.file.filename}`;
  }

  const ourServices = await prisma.ourServices.create({ data: payload });

  return ourServices;
};

const getOurServicess = async (req: Request) => {
  const queryBuilder = new QueryBuilder(req.query, prisma.ourServices);
  const results = await queryBuilder
    .filter(ourServicesFilterFields)
    .search(ourServicesSearchFields)
    .nestedFilter(ourServicesNestedFilters)
    .sort()
    .paginate()
    .include(ourServicesInclude)
    .fields()
    .filterByRange(ourServicesRangeFilter)
    .execute();

  const meta = await queryBuilder.countTotal();
  return { data: results, meta };
};

const getOurServicesById = async (id: string) => {
  return prisma.ourServices.findUnique({ where: { id } });
};

const updateOurServices = async (req: Request) => {
  const { id } = req.params;
  const data = req.body;

  const whereClause: Prisma.OurServicesWhereUniqueInput = {
    id,
  };

  const existing = await prisma.ourServices.findUnique({ where: whereClause });
  if (!existing) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      `OurServices not found with this id: ${id}`
    );
  }

  return prisma.ourServices.update({
    where: whereClause,
    data: {
      ...data,
    },
  });
};

const deleteOurServices = async (req: Request) => {
  await prisma.ourServices.delete({ where: { id: req.params.id } });
};

export const OurServicesServices = {
  getOurServicess,
  getOurServicesById,
  updateOurServices,
  deleteOurServices,
  createOurServices,
};
