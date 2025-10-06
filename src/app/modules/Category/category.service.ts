import { Request } from "express";
import prisma from "../../../shared/prisma";
import QueryBuilder from "../../../utils/queryBuilder";
import {
  categoryFilterFields,
  categoryInclude,
  categoryNestedFilters,
  categoryRangeFilter,
  categorySearchFields,
} from "./category.constant";
import httpStatus from "http-status";
import ApiError from "../../../errors/ApiErrors";
import { Prisma } from "@prisma/client";
import { subCategorySearchFields } from "../SubCategory/subCategory.constant";

const createCategory = async (req: Request) => {
  const payload = req.body;
  const category = await prisma.category.create({ data: payload });
  return category;
};

const getCategorys = async (req: Request) => {
  const queryBuilder = new QueryBuilder(req.query, prisma.category);

  const results = await queryBuilder
    .filter(categoryFilterFields)
    .search(categorySearchFields)
    .nestedFilter(categoryNestedFilters)
    .sort()
    .paginate()
    .include(categoryInclude)
    .fields()
    .filterByRange(categoryRangeFilter)
    .execute();

  const meta = await queryBuilder.countTotal();
  return { data: results, meta };
};

const getCategoryById = async (id: string) => {
  return prisma.category.findUnique({ where: { id } });
};

const updateCategory = async (req: Request) => {
  const { id } = req.params;
  const data = req.body;

  const existing = await prisma.category.findUnique({ where: { id } });
  if (!existing) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      `Category not found with this id: ${id}`
    );
  }

  return prisma.category.update({
    where: { id },
    data: {
      ...data,
    },
  });
};

const deleteCategory = async (req: Request) => {
  await prisma.category.delete({ where: { id: req.params.id } });
};

const getSubcategoriesByCategory = async (req: Request, id: string) => {
  const queryBuilder = new QueryBuilder<Prisma.SubCategoryWhereInput>(
    req.query,
    prisma.subCategory
  );

  const rawFilter: Prisma.SubCategoryWhereInput = { categoryId: id };

  const results = await queryBuilder
    .filter(categoryFilterFields)
    .search(subCategorySearchFields)
    .nestedFilter(categoryNestedFilters)
    .sort()
    .paginate()
    .include(categoryInclude)
    .fields()
    .rawFilter(rawFilter)
    .filterByRange(categoryRangeFilter)
    .execute();

  console.log(results);
  const meta = await queryBuilder.countTotal();
  return { data: results, meta };
};

const getCategoryByBrand = async (query: any) => {
  const search = query.search;

  // Validate if the input is a valid MongoDB ObjectId
  const isValidObjectId = (id: string) => /^[a-fA-F0-9]{24}$/.test(id);

  // Step 1: Find matching category by name
  const category = await prisma.category.findFirst({
    where: {
      categoryName: !isValidObjectId(search) ? search : undefined,
    },
  });

  // Step 2: Find subcategories either by matched categoryId or subName
  const subCategories = await prisma.subCategory.findMany({
    where: {
      OR: [
        category?.id ? { categoryId: category.id } : undefined,
        !isValidObjectId(search) ? { subName: search } : undefined,
      ].filter(Boolean) as Prisma.SubCategoryWhereInput[],
    },
  });

  const subCategoryIds = subCategories.map((sc) => sc.id);

  console.log(subCategoryIds, "Subcategory IDs found");

  // Step 3: Find matching products
  const products = await prisma.products.findMany({
    where: {
      OR: [
        subCategoryIds.length
          ? { subCategoryId: { in: subCategoryIds } }
          : undefined,
        isValidObjectId(search) ? { subCategoryId: search } : undefined,
        isValidObjectId(search) ? { brandId: search } : undefined,
      ].filter(Boolean) as Prisma.ProductsWhereInput[],
    },
    include: {
      subCategory: {
        select: {
          subName: true,
        },
      },
      brand: {
        select: {
          brandName: true,
        },
      },
    },
  });

  const brandNames = products.reduce<string[]>((curr, product) => {
    const brandName = product.brand?.brandName;
    if (brandName && !curr.includes(brandName)) {
      curr.push(brandName);
    }
    return curr;
  }, []);

  console.log(brandNames, "Brand names found");

  return {
    brandNames,
  };
};

export const CategoryServices = {
  getCategorys,
  getCategoryById,
  updateCategory,
  deleteCategory,
  createCategory,
  getSubcategoriesByCategory,
  getCategoryByBrand,
};
