import express from "express";

import { AuthRoutes } from "../modules/Auth/auth.routes";
import { CategoryRoutes } from "../modules/Category/category.route";
import path from "path";
import { SubCategoryRoutes } from "../modules/SubCategory/subCategory.route";
import { OurPatnersRoutes } from "../modules/OurPatners/ourPatners.route";
import { OurServicesRoutes } from "../modules/OurServices/ourServices.route";
import { BrandRoutes } from "../modules/Brand/brand.route";
import { BlogsRoutes } from "../modules/Blogs/blogs.route";
import { ProductsRoutes } from "../modules/Products/products.route";
import { ReviewRoutes } from "../modules/Review/review.route";
import { OrderDetailsRoutes } from "../modules/OrderDetails/orderDetails.route";
import { PaymentRoutes } from "../modules/Payment/payment.route";
import { DashboardRoutes } from "../modules/Dashboard/dashboard.route";
import { ContactRoutes } from "../modules/Contact/contact.route";
import { UserRoutes } from "../modules/User/user.route";
import { ManualInvoiceRoutes } from "../modules/ManualInvoice/manualInvoice.route";

const router = express.Router();

const moduleRoutes = [
  {
    path: "/auth",
    route: AuthRoutes,
  },
  { 
    path: "/user",
    route: UserRoutes

  },
  {
    path: "/categories",
    route: CategoryRoutes,
  },
  {
    path: "/subcategories",
    route: SubCategoryRoutes,
  },
  {
    path: "/our-partners",
    route: OurPatnersRoutes,
  },
  {
    path: "/our-services",
    route: OurServicesRoutes,
  },
  {
    path: "/brands",
    route: BrandRoutes,
  },
  {
    path: "/blogs",
    route: BlogsRoutes,
  },
  {
    path: "/products",
    route: ProductsRoutes,
  },
  {
    path: "/reviews",
    route: ReviewRoutes,
  },
  {
    path: "/order",
    route: OrderDetailsRoutes,
  },
  {
    path: "/payment",
    route: PaymentRoutes,
  },
  {
    path: "/dashboard",
    route: DashboardRoutes,
  },
  {
    path: "/contacts",
    route: ContactRoutes,
  },
  {
    path: "/manual-invoice",
    route: ManualInvoiceRoutes
  }
];

OurServicesRoutes;
moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
