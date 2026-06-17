import { Router } from "express";

import multer from "multer";

import {detectDisease} from "./disease.controller.js";

const upload = multer( {dest:"uploads/"} );

const router = Router();

router.post("/detect", upload.single("image"), detectDisease);

export default router;