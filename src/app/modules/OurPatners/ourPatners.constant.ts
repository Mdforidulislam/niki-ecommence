import { NestedFilter } from "../../../interfaces/nestedFiltering";
import { rangeFilteringPrams } from "../../../utils/queryBuilder";

// Fields for basic filtering
export const ourPatnersFilterFields = [];

// Fields for top-level search
export const ourPatnersSearchFields = ["name", "website"];

// Nested filtering config
export const ourPatnersNestedFilters: NestedFilter[] = [
  // { key: "user", searchOption: "search", queryFields: ["name"] },
];

// Range-based filtering config
export const ourPatnersRangeFilter: rangeFilteringPrams[] = [
  {
    field: "createdAt",
    maxQueryKey: "maxDate",
    minQueryKey: "minDate",
    dataType: "date",
  },
];

// Prisma include configuration
export const ourPatnersInclude = {};
