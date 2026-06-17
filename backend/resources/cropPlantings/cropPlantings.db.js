import prisma from "../../config/prisma.js";

export const create = (data) => {

  return prisma.cropPlanting.create({

    data,

    include: {

      farm: true,

      crop: true,

    },

  });

};

export const getAll = () => {

  return prisma.cropPlanting.findMany({

    include: {

      farm: true,

      crop: true,

    },

    orderBy: {

      plantingDate: "desc",

    },

  });

};

export const remove = (id) => {

  return prisma.cropPlanting.delete({

    where: { id },

  });

};