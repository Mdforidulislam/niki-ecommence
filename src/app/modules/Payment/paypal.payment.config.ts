import {
  ApiError,
  CheckoutPaymentIntent,
  Client,
  Environment,
  LogLevel,
  OrdersController,
} from "@paypal/paypal-server-sdk";
import config from "../../../config";

// 🔐 Setup PayPal SDK Client
const client = new Client({

  clientCredentialsAuthCredentials: {
    oAuthClientId: config.paypal_credentials.paypal_client_id as string,
    oAuthClientSecret: config.paypal_credentials.paypal_secret as string,
  },

  environment: Environment.Sandbox,
    // config.paypal_credentials.paypal_environment === "live" ? Environment.Production : Environment.Sandbox,
  logging: {
    logLevel: LogLevel.Info,
    logRequest: { logBody: true },
    logResponse: { logHeaders: true },
  },
});


const ordersController = new OrdersController(client);

// 🧠 Create PayPal Order
export const createOrder = async (cart:{
    amount?: string;
    currency?: string;
    metadata?: {
      userId?: string;
      orderId?: string
    };
}) => {
  const requestBody = {
    body: {
    intent: CheckoutPaymentIntent.Capture,
    applicationContext: {
      returnUrl: "http://shokutec.jp/payment/success",  
      cancelUrl: "http://shokutec.jp/payment/cancel",  
    },
      purchaseUnits: [
        {
          amount: {
            currencyCode: cart?.currency || "USD",
            value: cart?.amount ?? "00.00",
          },
          customId: cart?.metadata?.orderId ?? "DEFAULT_ORDER_ID"
        },
      ],
    },
    prefer: "return=representation",
  };

  try {
    const { body, statusCode } = await ordersController.createOrder(requestBody);
    return {
      jsonResponse: typeof body === "string" ? JSON.parse(body) : body,
      httpStatusCode: statusCode,
    };
  } catch (error) {
    if (error instanceof ApiError) {
      console.error("PayPal API Error (Create):", error.message);
      throw new Error("PayPal order creation failed");
    }
    throw error;
  }
};

export  const captureOrder = async (orderID : string) => {
  
  const collect = {
    id: orderID,
    prefer: "return=minimal",
  };

  try {
    const { body, ...httpResponse } = await ordersController.captureOrder(
      collect
    );

    return {
      jsonResponse: typeof body === "string" ? JSON.parse(body) : body,
      httpStatusCode: httpResponse.statusCode,
    };
  } catch (error) {
    if (error instanceof ApiError) {
      // const { statusCode, headers } = error;
      throw new Error(error.message);
    }
  }

};


export const getingOrder = async(orderID : string) => {
  const collect = {
    id: "77Y5755706133240R",
    prefer: "return=minimal",
  };

  const { body, ...httpResponse } = await ordersController.getOrder(collect);

  return {
    jsonResponse: typeof body === "string" ? JSON.parse(body) : body,
    httpStatusCode: httpResponse.statusCode,
  };
}

