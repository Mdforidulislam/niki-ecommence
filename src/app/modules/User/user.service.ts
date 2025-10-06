import { Request } from "express";
import prisma from "../../../shared/prisma";
import QueryBuilder from "../../../utils/queryBuilder";
import {
  userFilterFields,
  userInclude,
  userNestedFilters,
  userRangeFilter,
  userSearchFields,
} from "./user.constant";
import config from "../../../config";
import httpStatus from "http-status";
import ApiError from "../../../errors/ApiErrors";
import { User } from "@prisma/client";


const getMe = async (req: Request ) => {
  const user = req.user as {
    id: string;
    email: string;
    role: string;
  };

  const response = await prisma.user.findUnique({
    where: {
      id: user.id,
    },
  });


  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, "User not found");
  }

  return response;
};

const getUsers = async (req: Request) => {
  const queryBuilder = new QueryBuilder(req.query, prisma.user);
  const results = await queryBuilder
    .filter(userFilterFields)
    .search(userSearchFields)
    .nestedFilter(userNestedFilters)
    .sort()
    .paginate()
    .include(userInclude)
    .fields()
    .filterByRange(userRangeFilter)
    .execute();

  const meta = await queryBuilder.countTotal();
  return { data: results, meta };
};

const getUserById = async (id: string) => {
  return prisma.user.findUnique({ where: { id } });
};

const updateUser = async (req: Request) => {
  const { id } = req.params;
  const data = req.body;

  if (req.file?.filename) {
      data.imageUrl = `${config.backend_url}/uploads/${req.file.filename}`;
    }

  console.log(req.file);
  console.log(data);

  return await prisma.user.update({
    where:{
      id
    },
    data:{
      ...data
    }
  })
};

const deleteUser = async (req: Request) => {
  await prisma.user.delete({ where: { id: req.params.id } });
};

export const UserServices = {
  getMe,  
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
};
