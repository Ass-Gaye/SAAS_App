import { Router } from "express";

import authRoutes
from "../resources/auth/auth.router.js";

import advisoryRoutes
from "../resources/advisories/advisories.router.js";

// import localityRoutes
// from "../resources/localities/localities.router.js";

import farmRoutes
from "../resources/farms/farms.router.js";

import cropPlantingRoutes
from "../resources/cropPlantings/cropPlantings.router.js";

import dashboardRoutes
from "../resources/dashboard/dashboard.router.js";

import cropRoutes
from "../resources/crops/crops.router.js";

import weatherRoutes from "../resources/weather/weather.router.js";

import  diseaseRoutes from "../resources/disease/disease.router.js";


const router = Router();

router.use("/auth", authRoutes);

router.use("/advisories", advisoryRoutes);

// router.use("/localities", localityRoutes);

router.use("/farms", farmRoutes);

router.use("/crop-plantings", cropPlantingRoutes);

router.use("/dashboard", dashboardRoutes);

router.use("/crops", cropRoutes);

router.use("/weather", weatherRoutes);

router.use("/disease", diseaseRoutes);

export default router;