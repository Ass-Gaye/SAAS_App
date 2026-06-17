import * as plantingDB
from "./cropPlantings.db.js";
import prisma from "../../config/prisma.js";


export const create =
async (req,res)=>{

  const planting =
    await plantingDB.create(
      req.body
    );

 
  const advisories =
    await prisma.advisory.findMany({

      where: {

        cropId:
          planting.cropId,

      },

    });

  for(
    const advisory
    of advisories
  ){

    await prisma.notification.create({

      data: {

        userId:
          req.user.userId,

        title:
          advisory.title,

        message:
          advisory.content,

      },

    });

  }

  return res
    .status(201)
    .json(planting);

};






export const getAll = async (
  req,
  res
) => {

  const data =
    await plantingDB.getAll();

  return res.json(data);

};

export const remove = async (
  req,
  res
) => {

  await plantingDB.remove(
    req.params.id
  );

  return res.json({

    message:
      "Planting deleted",

  });

};