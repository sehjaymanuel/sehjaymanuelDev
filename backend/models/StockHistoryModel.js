import mongoose from "mongoose";

const stockHistorySchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    changedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // admin user
    changeType: { type: String, enum: ["increase", "decrease", "set"], required: true },
    qtyChange: { type: Number, required: true }, // e.g., -3, +100
    previousStock: { type: Number, required: true },
    newStock: { type: Number, required: true },
    note: { type: String }, // optional reason for change
  },
  { timestamps: true }
);

const StockHistory = mongoose.model("StockHistory", stockHistorySchema);
export default StockHistory;
