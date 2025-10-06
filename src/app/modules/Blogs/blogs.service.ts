import fs from "fs";
import path from "path";

import { Request } from "express";
import prisma from "../../../shared/prisma";
import QueryBuilder from "../../../utils/queryBuilder";
import {
  blogsFilterFields,
  blogsInclude,
  blogsNestedFilters,
  blogsRangeFilter,
  blogsSearchFields,
} from "./blogs.constant";
import config from "../../../config";
import httpStatus from "http-status";
import ApiError from "../../../errors/ApiErrors";
import { Prisma } from "@prisma/client";

const createBlogs = async (req: Request) => {
  const payload = req.body;

  const userId = (req.user as { id: string })?.id
 
  if (!userId) {
    throw new ApiError(httpStatus.FORBIDDEN, "User not authorized");
  }

  const blogs = await prisma.blogs.create({
    data: {
      ...payload,
      userId, // attach the user ID
    },
  });

  return blogs;
};

const getBlogss = async (req: Request) => {
  const queryBuilder = new QueryBuilder(req.query, prisma.blogs);
  const results = await queryBuilder
    .filter(blogsFilterFields)
    .search(blogsSearchFields)
    .nestedFilter(blogsNestedFilters)
    .sort()
    .paginate()
    .include(blogsInclude)
    .fields()
    .filterByRange(blogsRangeFilter)
    .execute();

  const meta = await queryBuilder.countTotal();
  return { data: results, meta };
};

const getBlogsById = async (id: string) => {
  return prisma.blogs.findUnique({ where: { id } });
};

const updateBlogs = async (req: Request) => {
  const { id } = req.params;
  const data = req.body;

  const whereClause: Prisma.BlogsWhereUniqueInput = {
    id,
  };

  const existing = await prisma.blogs.findUnique({ where: whereClause });
  if (!existing) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      `Blogs not found with this id: ${id}`
    );
  }



  if (req.file?.filename) {
    const oldImageUrl = existing.image;

    if(oldImageUrl) {
      const oldImagePath = path.join(
          process.cwd(),
          "uploads",
          path.basename(oldImageUrl || "")
      );

      // Delete the old image if it exists
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }
 
    data.image = `${config.backend_url}/uploads/${req.file.filename}`;
  }

  return prisma.blogs.update({
    where: whereClause,
    data: {
      ...data,
    },
  });
};

const deleteBlogs = async (req: Request) => {
  const { id } = req.params;

  // Step 1: Find the blog entry
  const existing = await prisma.blogs.findUnique({ where: { id } });

  if (!existing) {
    throw new ApiError(httpStatus.NOT_FOUND, `Blog not found with id: ${id}`);
  }

  // Step 2: Delete associated image file (if exists)
  try {
    const imageUrl = new URL(existing.image || "");
    const filename = path.basename(imageUrl.pathname); // Get only the filename
    const imagePath = path.join(process.cwd(), "uploads", filename);

    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }
  } catch (err) {
    console.warn("Failed to parse image URL or delete file:", err);
  }

  // Step 3: Delete blog entry from DB
  await prisma.blogs.delete({ where: { id } });
};

export const BlogsServices = {
  getBlogss,
  getBlogsById,
  updateBlogs,
  deleteBlogs,
  createBlogs,
};
