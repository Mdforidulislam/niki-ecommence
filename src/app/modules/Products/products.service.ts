import fs from "fs";
import path from "path";

import { Request, response } from "express";
import prisma from "../../../shared/prisma";
import QueryBuilder from "../../../utils/queryBuilder";
import {
  productsFilterFields,
  productsInclude,
  productsNestedFilters,
  productsRangeFilter,
  productsSearchFields,
} from "./products.constant";
import config from "../../../config";
import httpStatus from "http-status";
import ApiError from "../../../errors/ApiErrors";
import { Prisma, Review } from "@prisma/client";

const createProducts = async (req: Request) => {
  const payload = req.body;

  if (!req.files) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Image is required");
  }

  const filesObj = req.files as {
    [fieldname: string]: Express.Multer.File[];
  };

  // Handle images (multiple)
  if (filesObj?.images && Array.isArray(filesObj.images)) {
    const imagePaths = filesObj.images.map((file) => {
      return `${config.backend_url}/uploads/${file.filename}`;
    });
    payload.images = imagePaths;
  }

  // Handle video (single)
  if (filesObj?.video && filesObj.video[0]) {
    const videoPath = `${config.backend_url}/uploads/${filesObj.video[0].filename}`;
    payload.video = videoPath;
  }

  const products = await prisma.products.create({
    data: { ...payload },
  });

  return products;
};

const getProductss = async (req: Request) => {
  const { featured, topRated, ratting, newStock, stockOffer , bestSeller } = req.query;

  const queryBuilder = new QueryBuilder<Prisma.ProductsWhereInput>(
    req.query,
    prisma.products
  );

  const results = await queryBuilder
    .filter(productsFilterFields)
    .search(productsSearchFields)
    .nestedFilter(productsNestedFilters)
    .sort()
    .paginate()
    .include(productsInclude)
    .fields()
    .rawFilter({
      featured:
        featured && featured === "true"
          ? true
          : featured === "false"
          ? false
          : undefined,
    })
    .filterByRange(productsRangeFilter)
    // .getAllQueries()
    .execute();

  const meta = await queryBuilder.countTotal();

  const newResponse = results
    .map((item: any) => {
      if (item.Review) {
        let productRattingSum = 0;

        item.Review.forEach((review: Review) => {
          productRattingSum += review.rating;
        });

        return {
          ...item,
          Review: productRattingSum / item.Review.length,
        };
      }
    })
    .filter((item: any) => {
      const oneHourAgo = new Date();
      oneHourAgo.setHours(oneHourAgo.getHours() - 1);

      if (newStock === "true") {
        return new Date(item.createdAt) >= oneHourAgo;
      }

      if (featured) {
        return item.featured === true;
      }

      if (ratting) {
        const avgRating = Number(item.Review);
        return avgRating >= parseInt(String(ratting));
      }

      if (topRated) {
        const avgRating = Number(item.Review);
        return true;
      }

      if (stockOffer) {
        if (item.stock > 0 && item.discount > 0) {
          return true;
        } else {
          return false;
        }
      }

      let isSellingFast = [];

      if (bestSeller) {
        return true
      }

      console.log(item,'checking');

      return true;
    });

  return { data: newResponse, meta };
};

const getProductsById = async (id: string) => {
  const productInfo = await prisma.products.findUnique({ 
    where: { id },
    include:{
      Review: true
    }
   });



   const reviews: { count: number; rating: number } = { count: 0, rating: 0 };

   productInfo?.Review.forEach((item : any)=>{
      reviews["count"] += 1;
      reviews["rating"] += item.rating;
  })

   reviews["rating"] = Number((reviews["rating"] / reviews["count"]).toFixed(2));
   return {
    ...productInfo,
    Review: reviews
   }
};

const updateProducts = async (req: Request) => {
        const { id } = req.params;
        const data = req.body;
        const user = req.user;

        const filesObj = req.files as { [fieldname: string]: Express.Multer.File[] };

        // Initialize arrays
        const imagePaths: string[] = [];
        const videoPaths: string[] = [];

        // Handle images (multiple files under 'images')
        if (Array.isArray(filesObj?.images)) {
          filesObj.images.forEach((file) => {
            imagePaths.push(`${config.backend_url}/uploads/${file.filename}`);
          });
        }

        // Handle video (usually single file under 'video')
        if (Array.isArray(filesObj?.video)) {
          filesObj.video.forEach((file) => {
            videoPaths.push(`${config.backend_url}/uploads/${file.filename}`);
          });
        }

        // Assign paths to data object
        if (imagePaths.length > 0) data.images = imagePaths;
        if (videoPaths.length > 0) data.video = videoPaths;

        // Check if product exists
        const whereClause: Prisma.ProductsWhereUniqueInput = { id };
        const existing = await prisma.products.findUnique({ where: whereClause });

        if (!existing) {
          throw new ApiError(
            httpStatus.NOT_FOUND,
            `Products not found with this id: ${id}`
          );
        };

        // Perform update
        return prisma.products.update({
          where: whereClause,
          data: {
            ...data,
          },
        });
};

const deleteProducts = async (req: Request) => {
  const productId = req.params.id;

  const product = await prisma.products.findUnique({
    where: { id: productId },
  });

  if (!product) {
    throw new ApiError(httpStatus.NOT_FOUND, "Product not found");
  }

  // Delete all image files
  if (product.images && Array.isArray(product.images)) {
    for (const imageUrl of product.images) {
      deleteFileFromUrl(imageUrl);
    }
  }

  // Delete video file (if exists)
  if (product.video) {
    if (Array.isArray(product.video)) {
      for (const videoUrl of product.video) {
        deleteFileFromUrl(videoUrl);
      }
    } else {
      deleteFileFromUrl(product.video);
    }
  }

  // Delete the product from the database
  await prisma.products.delete({ where: { id: productId } });

  return { message: "Product deleted successfully" };
};

const getProductHomePage = async (req: Request) => {
  const response = await prisma.products.findMany({
    include: {
      subCategory: {
        include: {
          category: {
            select: {
              id: true,
              categoryName: true,
              featured: true,
            },
          },
        },
      },

      Review: {
        select: {
          rating: true,
        },
      },
      brand: {
        select: {
          id: true,
          brandName: true,
        },
      },
    },
  });

function transformProductsToData(products: any[]) {
  const featured = products.filter((p) => p.featured);
  const popular = [...products]
    .sort((a, b) => b.totalSales - a.totalSales)
    .slice(0, 10);
  const recent = [...products]
    .filter(
      (p) =>
        new Date(p.createdAt).getTime() >=
        Date.now() - 30 * 24 * 60 * 60 * 1000
    )
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return {
      featuresProduct: featured,
      mostPopularProduct: popular,
      newProduct: recent
  };

}

return transformProductsToData(response);

};

export const ProductsServices = {
  getProductss,
  getProductsById,
  updateProducts,
  deleteProducts,
  createProducts,
  getProductHomePage,
};

// Helper to delete file by full URL
const deleteFileFromUrl = (fileUrl: string) => {
  try {
    const filename = fileUrl.split("/uploads/")[1];
    if (filename) {
      const filePath = path.join(__dirname, "../../uploads", filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        console.log(`Deleted file: ${filename}`);
      }
    }
  } catch (err) {
    console.error(`Failed to delete file: ${fileUrl}`, err);
  }
};
