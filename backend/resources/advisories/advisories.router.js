import { Router } from "express";

import * as controller
from "./advisories.controller.js";

const router = Router();

router.post("/", controller.create);

router.get("/", controller.getAll);

router.get("/crop/:cropId", controller.getByCrop);

export default router;