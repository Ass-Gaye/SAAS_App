import * as farmDB from "./farms.db.js";
import prisma from "../../config/prisma.js";

export const create = async (req, res) => {
  if (!req.user) return res.status(401).json({ message: "Authentication required" });

  try {
    const result = await prisma.$transaction(async (tx) => {
      const farm = await tx.farm.create({ data: req.body });
      await tx.auditLog.create({
        data: { userId: req.user.userId, action: "CREATE", entity: "Farm" },
      });
      return farm;
    });

    return res.status(201).json(result);
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ message: "Unique constraint failed", meta: err.meta });
    }
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getAll = async (
  req,
  res
) => {

  const farms =
    await farmDB.getFarms();

  return res.json(farms);
};

export const getOne = async (
  req,
  res
) => {

  try {
    const farm = await farmDB.getFarmById(req.params.id);
    return res.json(farm);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const update = async (
  req,
  res
) => {

  try {
    // If farmer role, ensure ownership
    if (req.user && req.user.role === "FARMER") {
      const existing = await prisma.farm.findUnique({ where: { id: req.params.id } });
      if (!existing || existing.farmerId !== req.user.userId) {
        return res.status(403).json({ message: "Not allowed" });
      }
    }

    const farm = await farmDB.updateFarm(req.params.id, req.body);
    return res.json(farm);
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ message: "Unique constraint failed", meta: err.meta });
    }
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const remove = async (
  req,
  res
) => {

  try {
    // Only admins/officers allowed by router, but double-check ownership if farmer
    if (req.user && req.user.role === "FARMER") {
      const existing = await prisma.farm.findUnique({ where: { id: req.params.id } });
      if (!existing || existing.farmerId !== req.user.userId) {
        return res.status(403).json({ message: "Not allowed" });
      }
    }

    await farmDB.deleteFarm(req.params.id);
    return res.json({ message: "Farm deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};


