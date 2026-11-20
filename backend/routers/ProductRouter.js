import express from 'express';
import expressAsyncHandler from 'express-async-handler';
import { isAdmin, isAuth } from '../utils.js';
import Product from '../models/ProductModel.js';
import Category from '../models/categoriesModel.js';
import StockHistory from '../models/StockHistoryModel.js';


const productRouter = express.Router();

productRouter.get('/newstocks', async (req, res) => {
  try {
    const newProducts = await Product.find({})
      .sort({ createdAt: -1 })
      .limit(3)
      .lean(); // faster — returns plain JS objects, not full Mongoose documents

    res.json(newProducts);
  } catch (error) {
    console.error(error); // log server-side for debugging
    res.status(500).json({ message: 'Error fetching new stocks' }); // don't leak raw error object to client
  }
});



productRouter.get(
  "/all",
   isAuth,
  expressAsyncHandler(async (req, res) => {
    const products = await Product.find().populate("category", "name");
    const categories = await Category.find();

    res.send({ products, categories }); // ✅ both in one response
  })
);



// Stock history route

  productRouter.get(
  "/stock/history",
  expressAsyncHandler(async (req, res) => {
    try {
      const history = await StockHistory.find({})
        .populate("product", "name")
        .populate("changedBy", "name email")
        .sort({ createdAt: -1 });

      res.send({
        success: true,
        data: history,
      });
    } catch (error) {
      console.error("❌ Stock history error:", error);
      res.status(500).send({
        success: false,
        message: "Error fetching stock history",
        error: error.message,
      });
    }
  })
);


// Stock update route
productRouter.put(
  "/:_id/stock",
  isAuth,

  expressAsyncHandler(async (req, res) => {
    try {
      const { qtyChange, note } = req.body;
      const productId = req.params._id;
      

      const product = await Product.findById(productId);
      if (!product) {
        return res.status(404).send({ message: "Product not found" });
      }

      if (qtyChange < 0 && product.countInStock + qtyChange < 0) {
        return res.status(400).send({ message: "Cannot reduce stock below 0" });
      }

      const previousStock = product.countInStock;
      product.countInStock += qtyChange;
      await product.save();

      await StockHistory.create({
        product: product._id,
        changedBy: req.user._id,
        changeType: qtyChange > 0 ? "increase" : "decrease",
        qtyChange: Math.abs(qtyChange),
        previousStock,
        newStock: product.countInStock,
        note,
      });

      res.send({ 
        success: true, 
        message: "Stock updated successfully", 
        product 
      });
    } catch (error) {
      console.error("Stock update error:", error);
      res.status(500).send({ 
        success: false, 
        message: "Error updating stock" 
      });
    }
  })
);



//manually log in stocks
productRouter.put(
  "/:_id/stock/overwrite",
  isAuth,
  isAdmin,
  expressAsyncHandler(async (req, res) => {
    const { countInStock } = req.body;
    const product = await Product.findById(req.params._id);

    if (!product) {
      return res.status(404).send({ message: "Product not found" });
    }

    const previousStock = product.countInStock;
    product.countInStock = Math.max(0, countInStock);
    await product.save();

    // Log history
    await StockHistory.create({
      product: product._id,
      changedBy: req.user._id,
      changeType: "overwrite",
      previousStock,
      newStock: product.countInStock,
    });

    res.send({
      message: "Stock overwritten",
      previousStock,
      newStock: product.countInStock,
    });
  })
);


// GET /api/shopItemsData
productRouter.get('/', async (req, res) => {
  try {
    const products = await Product.find({});
    res.send(products);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// GET /api/shopItemsData/:id
productRouter.get('/:_id', async (req, res) => {
  try {
    const product = await Product.findById(req.params._id);
    if (product) {
      res.send(product);
    } else {
      res.status(404).send({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});


/*
productRouter.get("/new-arrivals", async (req, res) => {
  try {
    const days = 30; // you can make this configurable
    const dateThreshold = new Date();
    dateThreshold.setDate(dateThreshold.getDate() - days);

    const products = await Product.find({
      createdAt: { $gte: dateThreshold },
    }).sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch new arrivals" });
  }
});
*/


export default productRouter;
