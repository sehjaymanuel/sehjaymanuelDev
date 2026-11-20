// routes/visitorRoutes.js
import express from "express";
import expressAsyncHandler from "express-async-handler";
import Visitor from "../models/Visitorsmodel.js";
import { isAdmin, isAuth } from "../utils.js";


const visitorRouter = express.Router();

// Track visitors (frontend calls this once on load)
visitorRouter.post(
  "/track",
  expressAsyncHandler(async (req, res) => {
    const today = new Date().toISOString().substring(0, 10);
    let visitor = await Visitor.findOne({ date: today });

    if (visitor) {
      visitor.count += 1;
      await visitor.save();
    } else {
      visitor = new Visitor({ date: today, count: 1 });
      await visitor.save();
    }

    res.send({ message: "Visitor tracked" });
  })
);

// Get daily visitors (Admin only)
visitorRouter.get(
  "/daily",
  isAuth,
  isAdmin,
  expressAsyncHandler(async (req, res) => {
    const visitors = await Visitor.find().sort({ date: -1 }).limit(30); // last 30 days
    res.send(visitors);
  })
);

export default visitorRouter;
// this router api at frontend should be called at index.js