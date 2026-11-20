import express from 'express';

import expressAsyncHandler from 'express-async-handler';
import { isAdmin, isAuth } from '../utils.js';
import Order from '../models/orderModel.js';
import Product from '../models/ProductModel.js';//this was not used


const orderRouter = express.Router();



orderRouter.get(
  '/mine',
  isAuth,
  expressAsyncHandler(async (req, res) => {
    try {
      const orders = await Order.find({
        user: req.user._id,
        paidAt: { $ne: null },
      })
      .sort({ createdAt: -1 })
      .populate({
        path: 'orderItems.product', // ← Change from 'items.product' to 'orderItems.product'
        select: 'name image price',
      });
      
      if (!orders || orders.length === 0) {
        return res.status(404).json({ 
          message: 'No paid orders found' 
        });
      }
      
      res.send(orders);
    } catch (error) {
      res.status(500).json({ 
        message: 'Error retrieving orders',
        error: error.message 
      });
    }
  })
);

orderRouter.get(
  '/allmine',
  isAuth,
  isAdmin, // 👈 protect this route
  expressAsyncHandler(async (req, res) => {
    try {
      const orders = await Order.find({})
        .sort({ createdAt: -1 })
        .populate('user', 'name email') // still get user info
        .populate({
          path: 'orderItems.product',
          select: 'name image price qty size color',
        });

      if (!orders || orders.length === 0) {
        return res.status(404).json({ message: 'No orders found' });
      }

      res.json({ orders });
    } catch (error) {
      res.status(500).json({
        message: 'Error retrieving orders',
        error: error.message,
      });
    }
  })
);




orderRouter.get(
  '/:_id', 
  isAuth, 
  expressAsyncHandler(async(req, res) => {
    const order = await Order.findById(req.params._id);
    if (order) {
      res.send(order); // success: sends order JSON
    } else {
      res.status(404).send({ message: 'Order not found' }); // error message if not found
    }
  })
);








orderRouter.post(
  '/',
  isAuth,
  expressAsyncHandler(async (req, res) => {
    const {
      orderItems,
      shipping,
      payment,
      itemsCount,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    } = req.body;

    if (orderItems.length === 0) {
      res.status(400).send({ message: 'Cart is empty' });
      return;
    }

    const order = new Order({
      orderItems,
      user: req.user._id,
      shipping,
      payment,
      itemsCount,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    });

    const createdOrder = await order.save();
    //this code should be removed bcos i have placed it at Paystackrouter.post("/verifypay", 
     // 🔹 Reduce product stock
    /*for (const item of orderItems) {
      const product = await Product.findById(item.product);
      if (product) {
        product.countInStock -= item.qty;
        if (product.countInStock < 0) product.countInStock = 0;
        await product.save();
      }
    }*/
    res.status(201).send({ message: 'New Order Created', order: createdOrder });
  })
);



//didnt use this code in my project
orderRouter.put(
  '/:_id/pay',
  isAuth,
  expressAsyncHandler(async (req, res) => {
    const order = await Order.findById(req.params._id);

    if (order) {
      order.isPaid = true;
      order.paidAt = Date.now();
      order.payment.paymentResult = {
        reference: req.body.reference,      // Paystack reference
        status: req.body.status,            // success, failed, etc.
        trans: req.body.trans,              // transaction ID (if returned)
        transaction: req.body.transaction,  // extra data from Paystack verify
        message: req.body.message           // "Approved" or error
      };

      const updatedOrder = await order.save();
      res.send({ message: 'Order Paid', order: updatedOrder });
    } else {
      res.status(404).send({ message: 'Order Not Found.' });
    }
  })
);



export default orderRouter;
