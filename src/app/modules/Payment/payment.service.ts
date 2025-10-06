import { Request } from "express";
import { format } from 'date-fns';
import prisma from "../../../shared/prisma";
import QueryBuilder from "../../../utils/queryBuilder";
import {
  paymentFilterFields,
  paymentInclude,
  paymentNestedFilters,
  paymentRangeFilter,
  paymentSearchFields,
} from "./payment.constant";
import config from "../../../config";
import httpStatus from "http-status";
import ApiError from "../../../errors/ApiErrors";
import stripe from "../../../helpars/stripe/stripe";
import { PaymentStatus } from "@prisma/client";
import { captureOrder, createOrder, getingOrder } from "./paypal.payment.config";
import { sendEmail } from "../../../helpars/emailSender/brevo.config";
import { ORDER_CONFIRMATION_TEMPLATE, PAYMENT_CONFIRMATION_TEMPLATE } from "../../../helpars/emailSender/emailTemplates";
import generatePDF from "../../../utils/order.invoice";



const createPayment = async (req: Request) => {

  const { orderId  } = req.body;

  if ( !orderId ) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Required fields are missing");
  }

  const findingOrder = await prisma.orderDetails.findFirst({
    where: {
      orderId: orderId,
    },
  });

  if (!findingOrder) {
    throw new ApiError(httpStatus.NOT_FOUND, "Order not found");
  }
   
  await prisma.payment.create({
    data: {
      userId: findingOrder.userId,
      orderId: orderId,
      description: "No description provided", 
      name: "unknown",
      status: PaymentStatus.PENDING,
      amount: findingOrder.amount ?? 0, 
    },
  });

  const jpyAmount = Number(findingOrder?.amount) || 0;

  // Convert JPY → USD using your current rate (example: 1 USD = 150 JPY)
  const conversionRate = 150;
  const usdAmount = jpyAmount / conversionRate;

  // Format to 2 decimal places string
  const formattedAmount = usdAmount.toFixed(2);

  const createOderPaypal = await createOrder({
    amount: formattedAmount || "0.00",
    currency: "USD",
    metadata: {
      userId: findingOrder.userId,
      orderId: orderId
    },
  });


  if (!createOderPaypal) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Payment creation failed");
  }

  return createOderPaypal;
};

const paypalCaptureOrder = async (req: Request) => {
  const { captureId, orderId } = req.body;


  const updateCapture = await captureOrder(captureId);

  if (!updateCapture) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Order capture failed");
  }

  const orderItem = await prisma.orderDetails.findFirst({
    where: { 
      orderId: orderId
     },
    include: { ProductsItem: true }
  });

  if (!orderItem) throw new ApiError(httpStatus.NOT_FOUND, 'Order not found');

  const productIds = orderItem.ProductsItem
    .map(item => item.productId)
    .filter((id): id is string => id !== null);


  const products = await prisma.products.findMany({
    where: {
      id: { in: productIds }
    }
  });

  const formattedItems = orderItem.ProductsItem.map(item => {
          const product = products.find(p => p.id === item.productId);

          return {
            date: format(new Date(orderItem.createdAt), 'yyyy/MM/dd'),
            orderId: orderItem.orderId,
            productName: product?.name || 'Unknown Product',
            janCode: product?.janCode || 'N/A',
            expiry: new Date(),
            boxes:  1,
            pieces:  item.quantity || 1,
            unit:  'Unit',
            unitPrice: `¥${(product?.price ?? item.price).toFixed(2)}`,
            amount: `¥${item.amount.toFixed(2)}`
          };
        });

        const subtotal = orderItem.ProductsItem.reduce((sum, item) => sum + item.amount, 0);
        const tax = subtotal * 0.08;
        const total = subtotal + tax;

        const formattedOrder = {
          items: formattedItems,
          totalBoxes: 1,
          totalPieces: formattedItems.map(item => item.pieces).reduce((a, b) => a + b, 0),
          subtotal: `¥${subtotal.toLocaleString()}`,
          tax: `¥${tax.toLocaleString()}`,
          total: `¥${total.toLocaleString()}`
        };

        // Optional: metadata to include
        const metadata = {
          orderId: orderItem.orderId,
          orderKey: orderItem.id
        };

        // Generate the PDF
    const invoice = await generatePDF(formattedOrder, metadata,{accountName:"",accountNo:"" ,bankName:"" ,branchName:"" ,bankAddress:""  });

   const order = await prisma.orderDetails.update({
      where: {
        id: orderItem.id,
      },
      data: {
        isSendInvoice: true,
        isPaymentComplete: true,
      },
      include:{
        ProductsItem: true
      }
    });

    await prisma.payment.updateMany({
      where: {
        orderId: orderId
      },
      data: {
        invoiceUrl: invoice,
        status: PaymentStatus.COMPLETED
      }
    })

      const findUser = await prisma.user.findFirst({
      where:{
        id: orderItem.userId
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


      const htmlContent = PAYMENT_CONFIRMATION_TEMPLATE
        .replace(/{email}/g, findUser?.email ?? "")
        .replace(/{address}/g, order.shippingInfo?.toLocaleString() ?? "")
        .replace(/{phone}/g, order.shippingInfo?.toLocaleString() ?? "")
        .replace(/{amount}/g, order.amount?.toFixed(2) ?? "0.00")
        .replace(/{order_id}/g, order.orderId)
        .replace(/{invoiceUrl}/g, `<a href="${invoice}" target="_blank">${invoice}</a>`)
        .replace(/{items}/g, itemsHTML);
      sendEmail(
        [
          { email: findUser?.email ?? "" },
          { email: config.admin_email ?? "" },
        ],
        "Payment Confirmation",
        htmlContent
      );
    }

      return {...updateCapture };
} 

const getingPaymentFromPaypal = async(req: Request) =>{
  const { captureId } = req.body;
  const updateCapture = await getingOrder(captureId);
  return updateCapture
}

const getPayments = async (req: Request) => {
  const queryBuilder = new QueryBuilder(req.query, prisma.payment);
  const results = await queryBuilder
    .filter(paymentFilterFields)
    .search(paymentSearchFields)
    .nestedFilter(paymentNestedFilters)
    .sort()
    .paginate()
    .include(paymentInclude)
    .fields()
    .filterByRange(paymentRangeFilter)
    .execute();

    console.log(results,'checking exiteing data here!');

  const meta = await queryBuilder.countTotal();
  return { data: results, meta };
};


const getPaymentsByUser = async (req: Request) => {

  const queryBuilder = new QueryBuilder(req.query, prisma.payment);
  const userId = (req.user as { id: string })?.id;

  const results = await queryBuilder
    .filter(paymentFilterFields)
    .search(paymentSearchFields)
    .nestedFilter(paymentNestedFilters)
    .sort()
    .paginate()
    .include(paymentInclude)
    .rawFilter({ userId })
    .fields()
    .filterByRange(paymentRangeFilter)
    .execute();
  const meta = await queryBuilder.countTotal();
  return { data: results, meta };
};

const getPaymentById = async (id: string) => {
  return prisma.payment.findUnique({ where: { id } });
};

const updatePayment = async (req: Request) => {
  return true;
};

const deletePayment = async (req: Request) => {
  await prisma.payment.delete({ where: { id: req.params.id } });
};

export const PaymentServices = {
  getPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
  createPayment,
  getPaymentsByUser,
  paypalCaptureOrder,
  getingPaymentFromPaypal
};
