
import mongoose from "mongoose";
import Visitor from "./models/Visitorsmodel.js";



const seedVisitor = async () => {
 
  await mongoose.connect(process.env.MONGODB_URL);
  await Visitor.create({ date: "2025-09-13", count: 1 });

  console.log("Visitor record inserted!");
  mongoose.disconnect();
};

seedVisitor();
