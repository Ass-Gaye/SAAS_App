import * as dashboardDB
from "./dashboard.db.js";

export const stats =
async (req,res)=>{

  const data =
    await dashboardDB.getStats();

  return res.json(data);

};