import express from "express";

import { isAdmin, isAuth } from "../utils.js";
import Product from "../models/ProductModel.js";
import Order from "../models/orderModel.js";
import User from "../models/userModel.js";
import Category from "../models/categoriesModel.js";

const adminRouter = express.Router();

// Get all products
adminRouter.get("/products", isAuth, isAdmin, async (req, res) => {
  const products = await Product.find({});
  res.send(products);
});



// Get all orders
adminRouter.get("/orders", isAuth, isAdmin, async (req, res) => {
  const orders = await Order.find({}).populate("user", "name email");
  res.send(orders);
});

// Get all users
adminRouter.get("/users", isAuth, isAdmin, async (req, res) => {
  const users = await User.find({});
  res.send(users);
});

// Get all categories
adminRouter.get("/categories", isAuth, isAdmin, async (req, res) => {
  const categories = await Category.find({});
  res.send(categories);
});



export default adminRouter;
