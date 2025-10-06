import { Prisma } from "@prisma/client";
import { NestedFilter } from "../../../interfaces/nestedFiltering";
import { rangeFilteringPrams } from "../../../utils/queryBuilder";

// Fields for basic filtering
export const categoryFilterFields = [];

// Fields for top-level search
export const categorySearchFields = ["categoryName"];

// Nested filtering config
export const categoryNestedFilters: NestedFilter[] = [
  // { key: "user", searchOption: "search", queryFields: ["name"] },
];

// Range-based filtering config
export const categoryRangeFilter: rangeFilteringPrams[] = [
  {
    field: "createdAt",
    maxQueryKey: "maxDate",
    minQueryKey: "minDate",
    dataType: "date",
  },
];

// Prisma include configuration
export const categoryInclude: Prisma.CategoryInclude = {};
