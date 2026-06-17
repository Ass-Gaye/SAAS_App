import { Router } from "express";

import * as controller from "./farms.controller.js";
import authenticate from "../../lib/middleware/auth.js";
import { authorize } from "../../lib/middleware/authorize.js";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize("ADMIN", "OFFICER", "FARMER"),
  controller.create
);

router.get(
  "/",
  controller.getAll
);

router.get(
  "/:id",
  controller.getOne
);

router.patch(
  "/:id",
  authenticate,
  authorize("ADMIN", "OFFICER", "FARMER"),
  controller.update
);

router.delete(
  "/:id",
  authenticate,
  authorize("ADMIN", "OFFICER"),
  controller.remove
);

export default router;