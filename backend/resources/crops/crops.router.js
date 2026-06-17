import { Router } from "express";

import * as controller from "./crops.controller.js";

import authenticate from "../../lib/middleware/auth.js";
import { authorize } from "../../lib/middleware/authorize.js";
import { validateCreateCrop } from "./crops.validation.js";

const router = Router();

router.post("/", authenticate, authorize("ADMIN", "OFFICER"), validateCreateCrop, controller.create);

router.get("/", controller.getAll);

router.put("/:id", authenticate, authorize("ADMIN", "OFFICER"), controller.update);

router.delete("/:id", authenticate, authorize("ADMIN", "OFFICER"), controller.remove);

export default router;