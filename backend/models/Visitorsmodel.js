// models/visitorModel.js
import mongoose from "mongoose";

const visitorSchema = new mongoose.Schema(
  {
    date: { type: String, required: true }, // e.g. "2025-09-13"
    count: { type: Number, default: 1 },
  },
  { timestamps: true }
);

const Visitor = mongoose.model("Visitor", visitorSchema);
export default Visitor;
