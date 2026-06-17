import * as advisoryDB from "./advisories.db.js";

export const create = async (req, res) => {

  const advisory = await advisoryDB.createAdvisory(
    req.body
  );

  return res.status(201).json(advisory);
};




export const getAll = async (req, res) => {

  const advisories = await advisoryDB.getAdvisories();

  return res.json(advisories);
};



export const getByCrop = async (req,res) => {

  const advisories =
    await advisoryDB.getByCrop(
      req.params.cropId
    );

  return res.json(
    advisories
  );

};