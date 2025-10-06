
import { NestedFilter } from "../../../interfaces/nestedFiltering";
import { rangeFilteringPrams } from "../../../utils/queryBuilder";

// Fields for basic filtering
export const orderDetailsFilterFields = [
	 "userId"
];

// Fields for top-level search
export const orderDetailsSearchFields = [];

// Nested filtering config
export const orderDetailsNestedFilters: NestedFilter[] = [
	// { key: "user", searchOption: "search", queryFields: ["name"] },

];

// Range-based filtering config
export const orderDetailsRangeFilter: rangeFilteringPrams[] = [
	{
		field: "createdAt",
		maxQueryKey: "maxDate",
		minQueryKey: "minDate",
		dataType: "date",
	},
];

// Prisma include configuration
export const orderDetailsInclude = {
	  ProductsItem :true,
	  user: {
		select: {
			id: true,
			email: true,
		}
	  }
};
