import prisma from "../../config/prisma.js";

export const createAlert = async (req, res) => {

  const alert = await prisma.weatherAlert.create({
      data: req.body
    });

  return res.status(201).json(alert);
};

export const getAlerts = async (req,res) => {

  const alerts = await prisma.weatherAlert.findMany();

  return res.json(alerts);
};