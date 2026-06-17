import { Router }
from "express";

import {

  ask,

} from "./ai.controller.js";

const router =
  Router();

router.post(
  "/ask",
  ask
);

export default router;