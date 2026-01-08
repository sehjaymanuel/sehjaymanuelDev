import express from "express";
import User from "../models/userModel.js";
import Product from "../models/ProductModel.js";
import Order from "../models/orderModel.js";
import Category from "../models/categoriesModel.js";
import expressAsyncHandler from 'express-async-handler';


const dashboardRouter = express.Router();

dashboardRouter.get(
  "/summary",
  expressAsyncHandler(async (req, res) => {
    const users = await User.countDocuments();
    const products = await Product.find(); // get product list
    const orders = await Order.find();
    const categories = await Category.find();

    const sales = orders.reduce((acc, o) => acc + o.totalPrice, 0);

    // sales by day
    const salesData = orders.map((o) => ({
      _id: o.createdAt.toISOString().slice(0, 10),
      totalSales: o.totalPrice,
    }));

    // products by category
    const categoryData = categories.map((c) => ({
      _id: c.name,
      count: products.filter(
        (p) => String(p.category) === String(c._id)
      ).length,
    }));
    const totalStock = products.reduce((acc, p) => acc + p.countInStock, 0);


    res.send({
      users,
      orders: orders.length,
      products: products.length, // ✅ count only
      sales,
      salesData,
      categoryData,
      totalStock,
    });
  })
);

export default dashboardRouter;


