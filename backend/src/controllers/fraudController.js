import FraudCase from "../models/fraud.model.js";
import { calculateFraud } from "../utils/fraudLogic.js";

export const predictFraud = async (req, res) => {
  const result = calculateFraud(req.body);

  const saved = await FraudCase.create({
    ...req.body,
    ...result
  });

  res.json(saved);
};

export const getHistory = async (req, res) => {
  const data = await FraudCase.find().sort({ createdAt: -1 });
  res.json(data);
};