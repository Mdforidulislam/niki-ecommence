import { Request } from "express";
import prisma from "../../../shared/prisma";
import { format } from "date-fns";
                                                                              
const getDashboardCardAnalysis = async (req: Request) => {
  
  const result = await prisma.orderDetails.findMany({
    where: {
      orderStatus: { in: ["DELIVERED", "SHIPPED"] },
    },
    include: {
      user: true,
    },
  });

  const totalCustomer: string[] = [];

  const finalResult = result.reduce(
    (acc, cur) => {
      if (!totalCustomer.includes(cur.userId)) {
        totalCustomer.push(cur.userId);
        acc.totalCustomers += 1;
      }

      acc.totalOrders += 1;
      acc.totalIncome += cur.amount ?? 0;

      return acc;
    },
    {
      totalIncome: 0,
      totalOrders: 0,
      totalCustomers: 0,
    }
  );

  return finalResult;
};

const getDashboardGraphAnalysis = async (req: Request) => {
  const dateFilter = req.query.dateFilter as string;
  let gteDate: Date | undefined;

  const now = new Date();
  if (dateFilter === "day") {
    gteDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  } else if (dateFilter === "weekly") {
    gteDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  } else if (dateFilter === "monthly") {
    gteDate = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
  }

  const orders = await prisma.orderDetails.findMany({
    where: {
      ...(gteDate && { createdAt: { gte: gteDate } }),
      orderStatus: { in: ["DELIVERED", "SHIPPED"] },
    },
    include: {
      user: true,
    },
  });

  // Grouping logic
  const groupedData: Record<
    string,
    { income: number; order: number; customers: Set<string> }
  > = {};

  orders.forEach((order) => {
    let dateKey: string;

    if (dateFilter === "day") {
      dateKey = format(order.createdAt, "EEE"); // e.g., Mon, Tue
    } else {
      dateKey = format(order.createdAt, "yyyy-MM-dd"); // e.g., 2025-06-01
    }

    if (!groupedData[dateKey]) {
      groupedData[dateKey] = {
        income: 0,
        order: 0,
        customers: new Set(),
      };
    }

    groupedData[dateKey].income += order.amount ?? 0;
    groupedData[dateKey].order += 1;
    groupedData[dateKey].customers.add(order.userId);
  });

  // Return formatted data
  if (dateFilter === "day") {
    // Return object keyed by day
    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const dayObject: Record<
      string,
      { income: number; order: number; totalCustomer: number }
    > = {};

    daysOfWeek.forEach((day) => {
      dayObject[day] = {
        income: groupedData[day]?.income || 0,
        order: groupedData[day]?.order || 0,
        totalCustomer: groupedData[day]?.customers.size || 0,
      };
    });

    return { day: dayObject };
  } else {
    // Return array grouped by date
    const resultArray = Object.keys(groupedData).map((date) => ({
      date,
      income: groupedData[date].income,
      order: groupedData[date].order,
      totalCustomer: groupedData[date].customers.size,
    }));

    return {
      [dateFilter]: resultArray.sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      ),
    };
  }
};

export const DashboardServices = {
  getDashboardCardAnalysis,
  getDashboardGraphAnalysis,
};
