import { Request } from "express";
import prisma from "../../../shared/prisma";
import QueryBuilder from "../../../utils/queryBuilder";
import {
  reviewFilterFields,
  reviewInclude,
  reviewNestedFilters,
  reviewRangeFilter,
  reviewSearchFields,
} from "./review.constant";
import config from "../../../config";
import httpStatus from "http-status";
import ApiError from "../../../errors/ApiErrors";
import { Prisma } from "@prisma/client";

const createReview = async (req: Request) => {
  const payload = req.body;
  const userId = (req.user as { id: string })?.id;
  const productId = req.params.id;

  if (!productId) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Product ID is required");
  }

  if (!userId) {
    throw new ApiError(httpStatus.FORBIDDEN, "User not authorized");
  }

  payload.userId = userId;
  payload.productId = productId;

  if (req.file?.filename) {
    payload.image = `${config.backend_url}/uploads/${req.file.filename}`;
  }

  const puchaseExists = await prisma.productsItem.findFirst({
    where: {
      productId: productId,
    },
    select: {
      id: true,
    },
  });



    if (!puchaseExists) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      "You must purchase this product to review it"
    );
  }

  const review = await prisma.review.create({ data: payload });
  return review;
};

const getReviewsByProductId = async (productId: string) => {

  if (!productId) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Product ID is required");
  }
  
    return prisma.review.findMany({
      where: {
        productId,
      },
      select: {
        id: true,
        rating: true,
        review: true,
        createdAt: true,
        updatedAt: true,
        User: {
          select: {
            id: true,
            lastName: true,
            firstName: true,
            email: true,
            imageUrl: true,
          }
        }
      }
    });

  };

const getReviews = async (req: Request) => {
  const user = req.user as { id: string };

  if (!user || !user.id) {
    throw new ApiError(httpStatus.FORBIDDEN, "User not authorized");
  }

  const finduser = await prisma.user.findFirst({
    where: {
      id: user.id,
    }
  })

  if(finduser){
    if(finduser.role === "USER"){
      req.query.userId = finduser.id;
    }
  }

  const queryBuilder = new QueryBuilder(req.query, prisma.review);
  const results = await queryBuilder
    .filter(reviewFilterFields)
    .search(reviewSearchFields)
    .nestedFilter(reviewNestedFilters)
    .sort()
    .paginate()
    .include(reviewInclude)
    .fields()
    .filterByRange(reviewRangeFilter)
    .execute();

  const meta = await queryBuilder.countTotal();
  return { data: results, meta };
};

const getReviewById = async (id: string) => {
  return prisma.review.findUnique({ where: { id } });
};

const updateReview = async (req: Request) => {
  const { id } = req.params;
  const data = req.body;
  const user = req.user;

  if (req.file?.filename) {
    data.image = `${config.backend_url}/uploads/${req.file.filename}`;
  }

  const whereClause: Prisma.ReviewWhereUniqueInput = {
    id,
  };

  const existing = await prisma.review.findUnique({ where: whereClause });

  if (!existing) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      `Review not found with this id: ${id}`
    );
  }

  return prisma.review.update({
    where: whereClause,
    data: {
      ...data,
    },
  });

};

const deleteReview = async (req: Request) => {
  await prisma.review.delete({ where: { id: req.params.id } });
};

export const ReviewServices = {
  getReviews,
  getReviewById,
  updateReview,
  deleteReview,
  createReview,
  getReviewsByProductId,
};
