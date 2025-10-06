import { Prisma } from "@prisma/client";
import { NestedFilter } from "../../../interfaces/nestedFiltering";
import { rangeFilteringPrams } from "../../../utils/queryBuilder";

// Fields for basic filtering
export const productsFilterFields = ["country", "make", "model"];

// Fields for top-level search
export const productsSearchFields = ["name", "description", "janCode"];

// Nested filtering config
export const productsNestedFilters: NestedFilter[] = [
  // { key: "user", searchOption: "search", queryFields: ["name"] },
  {
    key: "subCategory",
    searchOption: "exact",
    queryFields: ["subName"],
  },
  { key: "brand", searchOption: "exact", queryFields: ["brandName"] },
  {
    key: "subCategory.category",
    searchOption: "exact",
    queryFields: ["categoryName"],
  },
];

// Range-based filtering config
export const productsRangeFilter: rangeFilteringPrams[] = [
  {
    field: "createdAt",
    maxQueryKey: "maxDate",
    minQueryKey: "minDate",
    dataType: "date",
  },
  {
    field: "price",
    maxQueryKey: "maxPrice",
    minQueryKey: "minPrice",
    dataType: "number",
  },
];

// Prisma include configuration
export const productsInclude: Prisma.ProductsInclude = {
  subCategory: {
    select: {
      id: true,
      subName: true,
      category: {
        select: {
          id: true,
          categoryName: true,
          featured: true,
        },
      },
    },
  },
  brand: {
    select: {
      id: true,
      brandName: true,
    },
  },
  Review: true,
};
