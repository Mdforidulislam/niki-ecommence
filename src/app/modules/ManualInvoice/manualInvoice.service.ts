import { format } from 'date-fns';
import { Request } from "express";
import prisma from "../../../shared/prisma";
import httpStatus from "http-status";
import ApiError from "../../../errors/ApiErrors";
import generatePDF from "../../../utils/order.invoice";
import { sendEmail } from '../../../helpars/emailSender/brevo.config';
import { ORDER_CONFIRMATION_TEMPLATE } from '../../../helpars/emailSender/emailTemplates';


export const createManualInvoice = async (req: Request) => {
  try {
    // Step 1: Validate orderId
    const orderIdRaw = req.query?.orderId;
    const orderId = Array.isArray(orderIdRaw) ? orderIdRaw[0] : orderIdRaw;

    if (!orderId || typeof orderId !== 'string') {
      throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid order id');
    }

    // Step 2: Fetch OrderDetails with product info
    const orderItem = await prisma.orderDetails.findFirst({
      where: { orderId },
      include: { ProductsItem: true }
    });

    if (!orderItem) {
      throw new ApiError(httpStatus.NOT_FOUND, 'Order not found');
    }

    const productIds = orderItem.ProductsItem
      .map(item => item.productId)
      .filter((id): id is string => !!id);

    const [products, user] = await Promise.all([
      prisma.products.findMany({ where: { id: { in: productIds } } }),
      prisma.user.findUnique({ where: { id: orderItem.userId } }),
    ]);

    // Step 3: Format items for PDF
    const formattedItems = orderItem.ProductsItem.map(item => {
      const product = products.find(p => p.id === item.productId);
      const price = product?.price ?? item.price;
      return {
        date: format(new Date(orderItem.createdAt), 'yyyy/MM/dd'),
        orderId: orderItem.orderId,
        productName: product?.name ?? 'Unknown Product',
        janCode: product?.janCode ?? 'N/A',
        expiry: new Date(), // TODO: use real expiry if available
        boxes: 1, // TODO: use actual if applicable
        pieces: item.quantity ?? 1,
        unit: 'Unit',
        unitPrice: `¥${price.toFixed(2)}`,
        amount: `¥${item.amount.toFixed(2)}`
      };
    });

    // Step 4: Calculate totals
    const subtotal = orderItem.ProductsItem.reduce((sum, item) => sum + item.amount, 0);
    const tax = +(subtotal * 0.08).toFixed(2); // 8% tax
    const total = subtotal + tax;

    const formattedOrder = {
      items: formattedItems,
      totalBoxes: 1,
      totalPieces: formattedItems.reduce((sum, item) => sum + item.pieces, 0),
      subtotal: `¥${subtotal.toLocaleString()}`,
      tax: `¥${tax.toLocaleString()}`,
      total: `¥${total.toLocaleString()}`
    };

    // Step 5: Generate invoice PDF
    const invoiceUrl = await generatePDF(formattedOrder, {
      orderId: orderItem.orderId,
      orderKey: orderItem.id
    }, {
      accountName: "Shokutee Co.,Ltd",
      accountNo: "4611694",
      bankName: "BANK OF MITSUBISHI TOKYO UFJ",
      branchName: "YOKOHAMA BRANCH",
      bankAddress: "3-27-1 I-bn-tw2chi Nibka-ku YokoharTB city, Japan"
    });

    // Step 6: Update DB with invoice info
    const updateInvoice = await prisma.orderDetails.update({
      where: { id: orderItem.id },
      data: {
        isSendInvoice: true,
        ManualTransaction: {
          connectOrCreate: {
            where: { id: orderItem.id }, // confirm if `id` is the unique key
            create: { invoiceUrl: invoiceUrl ?? '' }
          }
        }
      }
    });

    // Step 7: Prepare and send confirmation email
    const emailHtml = ORDER_CONFIRMATION_TEMPLATE
      .replace('{name}', orderItem.name ?? '')
      .replace('{order_id}', orderItem.orderId)
      .replace('{invoiceUrl}', invoiceUrl ?? '')
      .replace('{total}', formattedOrder.total);

    await sendEmail(
      [{ email: user?.email ?? '' }],
      `Invoice for Order ${orderItem.orderId}`,
      emailHtml
    );

    return updateInvoice;

  } catch (err: any) {
    console.error('Failed to create manual invoice:', err);
    throw new ApiError(
      err.statusCode ?? httpStatus.INTERNAL_SERVER_ERROR,
      err.message ?? 'Something went wrong while creating the invoice'
    );
  }
};

const getManualInvoices = async (req: Request) => {

	const allPaymentList = await prisma.payment.findMany({
		select:{
			id:true
		}
	});

	
	
	const allOrdersList = await prisma.orderDetails.findMany({
			where: {
				id: {
				   notIn: allPaymentList.map(item => item.id),
				},
			},
	});

	return allOrdersList;
};

const getManualInvoiceById = async (id: string) => {
	// return prisma.manualInvoice.findUnique({ where: { id } });
	return true;
};

const updateManualInvoice = async (req: Request) => {
	const { id } = req.params;
	const data= req.body;
	const user = req.user;
	// const role = user?;

	// if (req.file?.filename) {
	// 	data.documentUrl = `${config.backend_url}/uploads/${req.file.filename}`;
	// }

	// const whereClause: Prisma.ManualInvoiceWhereUniqueInput = {
	// 	id,
	// 	...(role === "-----" ? { userId: user.id } : {}),
	// };

	// const existing = await prisma.manualInvoice.findUnique({ where: whereClause });
	// if (!existing) {
	// 	throw new ApiError(httpStatus.NOT_FOUND, `ManualInvoice not found with this id: ${id}`);
	// }

	// return prisma.manualInvoice.update({
	// 	where: whereClause,
	// 	data: {
	// 		...data,
	// 	},
	// });


	return true;
};

const deleteManualInvoice = async (req: Request) => {
	// await prisma.manualInvoice.delete({ where: { id: req.params.id } });
	return true;
};

export const ManualInvoiceServices = {
	getManualInvoices,
	getManualInvoiceById,
	updateManualInvoice,
	deleteManualInvoice,
	createManualInvoice
};