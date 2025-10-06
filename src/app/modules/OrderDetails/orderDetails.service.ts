import { Request } from "express";
import prisma from "../../../shared/prisma";
import QueryBuilder from "../../../utils/queryBuilder";
import {
  orderDetailsFilterFields,
  orderDetailsInclude,
  orderDetailsNestedFilters,
  orderDetailsRangeFilter,
  orderDetailsSearchFields,
} from "./orderDetails.constant";
import config from "../../../config";
import httpStatus from "http-status";
import ApiError from "../../../errors/ApiErrors";
import { Prisma } from "@prisma/client";
import { sendEmail } from "../../../helpars/emailSender/brevo.config";
import { ORDER_CONFIRMATION_TEMPLATE } from "../../../helpars/emailSender/emailTemplates";


const createOrderDetails = async (req: Request) => {
  const payload = req.body;

  if (req.file?.filename) {
    payload.image = `${config.backend_url}/uploads/${req.file.filename}`;
  }

  // ✅ Parse ProductsItem if sent as JSON string
  if (typeof payload.ProductsItem === "string") {
    payload.ProductsItem = JSON.parse(payload.ProductsItem);
  }

  type ProductItem = { productId: string; quantity: number };

  const productItemsToCreate = [];

  for (const item of payload.ProductsItem as ProductItem[]) {

    const product = await prisma.products.findUnique({
      where: { id: item.productId },
      select: { price: true }
    });

    await prisma.products.update({
      where:{
        id: item.productId 
      },
      data: {
        stock: {
          decrement: item.quantity
        },
        totalSales:{
          increment: item.quantity
        }
      }
    })

    if (!product) {
      throw new Error(`Product not found for ID: ${item.productId}`);
    }

    productItemsToCreate.push({
      productId: item.productId,
      quantity: item.quantity,
      price: product.price,
      amount: payload.totalAmount,
    });

  }

  payload.amount = payload.totalAmount;
  payload.orderStatus = "PENDING";


 const generateOrderId = (): string => {
  const randomSixDigits = Math.floor(100000 + Math.random() * 900000); 
  return `S-${randomSixDigits}`;
 };


  const order = await prisma.orderDetails.create({
    data: {
      userId: payload.userId,
      shippingInfo: payload.shippingInfo,
      name: payload.name,
      orderId: generateOrderId(),
      description: payload.description,
      amount: payload.amount,
      orderStatus: payload.orderStatus,
      ProductsItem: {
        create: productItemsToCreate,
      },
    },
    include: {
      ProductsItem: true,
    },
  });

  const user = await prisma.user.findFirst({
    where: {
      id: payload.userId,
    }
  })

 if (order) {

  const itemsHTML = order.ProductsItem.map((item) => {
    return `
      <li style="padding: 10px 0; border-bottom: 1px solid #eee;">
        <div><strong>Product ID:</strong> ${item.productId}</div>
        <div><strong>Quantity:</strong> ${item.quantity}</div>
        <div><strong>Price:</strong> $${item.price}</div>
      </li>
    `;
  }).join("");

  const htmlContent = ORDER_CONFIRMATION_TEMPLATE
    .replace(/{email}/g, user?.email ?? "")
    .replace(/{address}/g, payload.shippingInfo?.address ?? "")
    .replace(/{phone}/g, payload.shippingInfo?.phone ?? "")
    .replace(/{amount}/g, payload.amount?.toFixed(2) ?? "0.00")
    .replace(/{order_id}/g, order.orderId)
    // .replace(/{invoiceUrl}/g, `<a href="${invoiceUrl}" target="_blank">${invoiceUrl}</a>`)
    .replace(/{items}/g, itemsHTML);
  sendEmail(
    [
      { email: user?.email ?? "" },
      { email: config.admin_email ?? "" },
    ],
    "Order Confirmation",
    htmlContent
  );
}

return order;
};

const getOrderDetailss = async (req: Request) => {


  const queryBuilder = new QueryBuilder(req.query, prisma.orderDetails);
  const results = await queryBuilder
    .filter(orderDetailsFilterFields)
    .search(orderDetailsSearchFields)
    .nestedFilter(orderDetailsNestedFilters)
    .sort()
    .paginate()
    .include(orderDetailsInclude)
    .fields()
    .filterByRange(orderDetailsRangeFilter)
    .execute();

    

    const data = await Promise.all(results.map(async (item: any) => {

      
     const invoiceUrl = await prisma.manualTransaction.findFirst({
              where:{
                orderId: item.id
              },
              select:{
                invoiceUrl: true
              }
            });



    const dataResepon =  Promise.all(item?.ProductsItem.map(async (productItem: any) => {
            const products = await prisma.products.findFirst({
                where: {
                    id: productItem.productId
                }
            });

            return {
                ...productItem,
                tasRate: null,
                numberOfBox:  null,
                image: products?.images
            };
        }));

        return {
            ...item,
            invoiceUrl: invoiceUrl ? invoiceUrl.invoiceUrl : null,
            ProductsItem: await dataResepon
        };

    }));


  const meta = await queryBuilder.countTotal();

  return { data: data, meta };
  
};

const getOrderDetailsById = async (id: string) => {

  const data = await prisma.orderDetails.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          id: true,
          email: true,
        },
      },
      ProductsItem: true,
    },
  });

  const dataResepon = data?.ProductsItem
    .map((item: any) => item.productId)
    .filter((id: string | null | undefined): id is string => Boolean(id));


  const product = await prisma.products.findMany({
    where: {
      id: {
        in: dataResepon,
      },
    },
    select: {
      images: true,
      id: true,
    },
  });

  data?.ProductsItem.map((item: any) => {
    const productItem = product.find((p: any) => p.id === item.productId);
    if(Object.keys(item).length > 0){
        item.image = productItem?.images || null;
    }
      
    return item;
  });

  return data;
};



const getOrderDetailsByCancelation = async (req: Request) => {
  return prisma.orderDetails.findMany({
    where:{
      userId: req.params.id,
      orderStatus: "CANCELED"
    }
  });
}

const updateOrderDetails = async (req: Request) => {
  const { id } = req.params;
  const data = req.body;

  if (req.file?.filename) {
    data.documentUrl = `${config.backend_url}/uploads/${req.file.filename}`;
  }

  const whereClause: Prisma.OrderDetailsWhereUniqueInput = {
    id,
  };

  const existing = await prisma.orderDetails.findUnique({ where: whereClause });
  if (!existing) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      `OrderDetails not found with this id: ${id}`
    );
  }

  



return prisma.orderDetails.update({
  where: { id },
  data: {
    ...data
  },
});


};

const deleteOrderDetails = async (req: Request) => {
  await prisma.orderDetails.delete({ where: { id: req.params.id } });
};

export const OrderDetailsServices = {
  getOrderDetailss,
  getOrderDetailsById,
  updateOrderDetails,
  deleteOrderDetails,
  createOrderDetails,
  getOrderDetailsByCancelation
};
