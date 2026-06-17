import prisma
from "../../config/prisma.js";

export const getRecommendations =
async (userId) => {

  const plantings =
    await prisma.cropPlanting.findMany({

      where: {
        farm: {
          farmerId: userId
        }
      },

      include: {
        crop: true
      }

    });

  const cropIds =
    plantings.map(
      p => p.cropId
    );

  return prisma.advisory.findMany({

    where: {
      cropId: {
        in: cropIds
      }
    }

  });

};