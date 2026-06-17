import prisma from "../../config/prisma.js";

export const getAll = () => {

  return prisma.crop.findMany({

    orderBy: {
      name: "asc",
    },

  });

};

export const create = (data) => {

  return prisma.crop.create({

    data,

  });

};

export const update = (id, data) => {

  return prisma.crop.update({

    where: {
       id

    },

    data,

  });

};

export const remove = (id) => {

  return prisma.crop.delete({

    where: { id },

  });

};