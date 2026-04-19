import express from "express";
import { predictFraud, getHistory } from "../controllers/fraudController.js";

const router = express.Router();

router.post("/predict", predictFraud);
router.get("/history", getHistory);

export default router;