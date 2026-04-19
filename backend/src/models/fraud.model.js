import mongoose from "mongoose";

const fraudSchema = new mongoose.Schema({
  amount: Number,
  location: String,
  previousClaims: Number,
  probability: Number,
  isFraud: Boolean,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("FraudCase", fraudSchema);