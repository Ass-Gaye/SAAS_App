import prisma from "../../config/prisma.js";

export const getStats = async () => {

  const [
    farmers,
    farms,
    crops,
    plantings,
    advisories,
    notifications
  ] = await Promise.all([

    prisma.user.count({
      where:{
        role:"FARMER"
      }
    }),

    prisma.farm.count(),

    prisma.crop.count(),

    prisma.cropPlanting.count(),

    prisma.advisory.count(),

    prisma.notification.count(),

  ]);

  return {
    farmers,
    farms,
    crops,
    plantings,
    advisories,
    notifications
  };
};