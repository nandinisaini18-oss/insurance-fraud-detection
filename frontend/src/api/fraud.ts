// frontend/src/api/fraud.ts
import API from "../api/Client";

export const predictFraud = (data: any) =>
  API.post("/fraud/predict", data);

export const getHistory = () =>
  API.get("/fraud/history");