import { Request } from "express";
import prisma from "../../../shared/prisma";
import QueryBuilder from "../../../utils/queryBuilder";
import {
  contactFilterFields,
  contactInclude,
  contactNestedFilters,
  contactRangeFilter,
  contactSearchFields,
} from "./contact.constant";
import config from "../../../config";
import httpStatus from "http-status";
import ApiError from "../../../errors/ApiErrors";
import { Prisma } from "@prisma/client";

const createContact = async (req: Request) => {
  const payload = req.body;
  if (req.file?.filename) {
    payload.image = `${config.backend_url}/uploads/${req.file.filename}`;
  }

  const contact = await prisma.contact.create({ data: payload });

  return contact;
};

const getContacts = async (req: Request) => {
  const queryBuilder = new QueryBuilder(req.query, prisma.contact);
  const results = await queryBuilder
    .filter(contactFilterFields)
    .search(contactSearchFields)
    .nestedFilter(contactNestedFilters)
    .sort()
    .paginate()
    .include(contactInclude)
    .fields()
    .filterByRange(contactRangeFilter)
    .execute();

  const meta = await queryBuilder.countTotal();
  return { data: results, meta };
};

const getContactById = async (id: string) => {
  return prisma.contact.findUnique({ where: { id } });
};

const updateContact = async (req: Request) => {
  const { id } = req.params;
  const data = req.body;
  const user = req.user;

  if (req.file?.filename) {
    data.documentUrl = `${config.backend_url}/uploads/${req.file.filename}`;
  }

  const whereClause: Prisma.ContactWhereUniqueInput = {
    id,
  };

  const existing = await prisma.contact.findUnique({ where: whereClause });
  if (!existing) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      `Contact not found with this id: ${id}`
    );
  }

  return prisma.contact.update({
    where: whereClause,
    data: {
      ...data,
    },
  });
};

const deleteContact = async (req: Request) => {
  await prisma.contact.delete({ where: { id: req.params.id } });
};

export const ContactServices = {
  getContacts,
  getContactById,
  updateContact,
  deleteContact,
  createContact,
};
