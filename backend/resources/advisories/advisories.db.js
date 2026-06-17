import  prisma  from "../../config/prisma.js";

export const createAdvisory = async (payload) => {

  return prisma.advisory.create({
    data: payload
  });

};

export const getAdvisories = async () => {

  return prisma.advisory.findMany({
    include: {
      crop: true
    }
  });

};

export const getByCrop = async (cropId) => {

  return prisma.advisory.findMany({

    where: {
      cropId,
    },

  });

};

