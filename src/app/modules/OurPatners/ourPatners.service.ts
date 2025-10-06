import fs from "fs";
import path from "path";
import { Request } from "express";
import prisma from "../../../shared/prisma";
import QueryBuilder from "../../../utils/queryBuilder";
import {
  ourPatnersFilterFields,
  ourPatnersInclude,
  ourPatnersNestedFilters,
  ourPatnersRangeFilter,
  ourPatnersSearchFields,
} from "./ourPatners.constant";
import config from "../../../config";
import httpStatus from "http-status";
import ApiError from "../../../errors/ApiErrors";
import { Prisma } from "@prisma/client";

const createOurPatners = async (req: Request) => {
  const payload = req.body;

  if (req.file?.filename) {
    payload.logo = `${config.backend_url}/uploads/${req.file.filename}`;
  }

  const ourPatners = await prisma.ourPatners.create({ data: payload });

  return ourPatners;
};

const getOurPatnerss = async (req: Request) => {
  const queryBuilder = new QueryBuilder(req.query, prisma.ourPatners);
  const results = await queryBuilder
    .filter(ourPatnersFilterFields)
    .search(ourPatnersSearchFields)
    .nestedFilter(ourPatnersNestedFilters)
    .sort()
    .paginate()
    .include(ourPatnersInclude)
    .fields()
    .filterByRange(ourPatnersRangeFilter)
    .execute();

  const meta = await queryBuilder.countTotal();
  return { data: results, meta };
};

const getOurPatnersById = async (id: string) => {
  return prisma.ourPatners.findUnique({ where: { id } });
};

const updateOurPatners = async (req: Request) => {
  const { id } = req.params;
  const data = req.body;

  const whereClause: Prisma.OurPatnersWhereUniqueInput = {
    id,
  };

  const existing = await prisma.ourPatners.findUnique({ where: whereClause });
  if (!existing) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      `OurPatners not found with this id: ${id}`
    );
  }

  if (req.file?.filename) {
    // Extract file name from old URL
    const oldLogoPath = existing.logo?.split("/uploads/")[1];
    if (oldLogoPath) {
      const fullPath = path.join(process.cwd(), "uploads", oldLogoPath);
      if (fs.existsSync(fullPath)) {
        fs.unlinkSync(fullPath); // delete old file
      }
    }
    data.logo = `${config.backend_url}/uploads/${req.file.filename}`;
  }

  return prisma.ourPatners.update({
    where: whereClause,
    data: {
      ...data,
    },
  });
};

const deleteOurPatners = async (req: Request) => {
  const partnerId = req.params.id;

  // 1. Find the partner first
  const partner = await prisma.ourPatners.findUnique({
    where: { id: partnerId },
  });

  if (!partner) {
    throw new ApiError(httpStatus.NOT_FOUND, "Partner not found");
  }

  // 2. Remove the logo file from the folder
  if (partner.logo) {
    const uploadsIndex = partner.logo.indexOf("/uploads/");
    if (uploadsIndex !== -1) {
      const relativePath = partner.logo.slice(uploadsIndex + 1); // remove leading slash
      const filePath = path.join(process.cwd(), relativePath); // absolute path

      fs.unlink(filePath, (err) => {
        if (err && err.code !== "ENOENT") {
          console.error("Error deleting logo file:", filePath, err);
        } else {
          console.log("Deleted logo file:", filePath);
        }
      });
    }
  }

  // 3. Delete the partner from DB
  await prisma.ourPatners.delete({ where: { id: partnerId } });

  return { message: "Partner deleted successfully" };
};

export const OurPatnersServices = {
  getOurPatnerss,
  getOurPatnersById,
  updateOurPatners,
  deleteOurPatners,
  createOurPatners,
};
