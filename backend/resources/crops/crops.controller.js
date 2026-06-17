import * as cropDB from "./crops.db.js";

export const getAll = async (req, res) => {

  const crops = await cropDB.getAll();

  return res.status(200).json(crops);

};

export const create = async (req, res) => {

  try {
    const crop = await cropDB.create(req.body);
    return res.status(201).json(crop);
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ message: "Unique constraint failed", meta: err.meta });
    }
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }

};

export const update = async (req, res) => {

  try {
    const crop = await cropDB.update(req.params.id, req.body);
    return res.json(crop);
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ message: "Unique constraint failed", meta: err.meta });
    }
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }

};

export const remove = async (req, res) => {

  try {
    await cropDB.remove(req.params.id);
    return res.json({ message: "Crop deleted" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }

};