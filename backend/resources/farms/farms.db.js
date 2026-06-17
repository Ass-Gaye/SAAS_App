import prisma from "../../config/prisma.js";

export const createFarm = async (data) => {
  return prisma.farm.create({
    data,
  });
};

export const getFarms = async () => {
  return prisma.farm.findMany({
    include: {
      locality: true,
      farmer: true,
    },
  });
};

export const getFarmById = async (id) => {
  return prisma.farm.findUnique({
    where: { id },
  });
};

export const updateFarm = async (id, data) => {
  return prisma.farm.update({
    where: { id },
    data,
  });
};

export const deleteFarm = async (id) => {
  return prisma.farm.delete({
    where: { id },
  });
};


export const getAll =() => {

  return prisma.farm.findMany({

    include: {

      locality:true,

    },

  });

};