import axios from "axios";
import express from "express";
import config from "../config.js";
import Order from "../models/orderModel.js";
import { sendInvoiceEmail } from "../utils.js";
import Product from "../models/ProductModel.js";

const Paystackrouter = express.Router();

// Verify Paystack payment
Paystackrouter.post("/verify", async (req, res) => {
  const { reference, orderId } = req.body;

  if (!reference) {
    return res.status(400).json({ error: "Reference is required" });
  }

  try {
    const response = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${config.PAYSTACK_SECRET_KEY}`,
        },
      }
    );

    const paymentData = response.data.data;

    if (paymentData.status === "success") {
      // ✅ Mark order as paid
      await Order.findByIdAndUpdate(orderId, {
        isPaid: true,
        paidAt: Date.now(),
        paymentResult: paymentData,
      });

      return res.json({ status: "success", paymentData });
    } else {
      return res.json({ status: "failed", paymentData });
    }
  } catch (error) {
    console.error("Paystack verify error:", error.response?.data || error.message);
    res.status(500).json({ error: "Payment verification failed" });
  }
});


/*Paystackrouter.post("/verify", async (req, res) => {
  const { reference, orderId } = req.body;

  if (!reference || !orderId) {
    return res.status(400).json({ error: "Reference and Order ID are required" });
  }

  try {
    const response = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${config.PAYSTACK_SECRET_KEY}`,
        },
      }
    );

    const paymentData = response.data.data;

    if (paymentData.status === "success") {
      const order = await Order.findById(orderId);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }

      order.isPaid = true;
      order.paidAt = Date.now();
      order.paymentResult = paymentData;
      await order.save();

      return res.json({ status: "success", message: "Order updated", order });
    } else {
      return res.json({ status: "failed", message: "Payment not successful", paymentData });
    }
  } catch (error) {
    console.error("Paystack verify error:", error.response?.data || error.message);
    res.status(500).json({ error: "Payment verification failed" });
  }
});*/






Paystackrouter.post("/verifypay", async (req, res) => {
  const { reference, orderId } = req.body;

  if (!reference || !orderId) {
    return res.status(400).json({ error: "Reference and Order ID are required" });
  }

  try {
    const response = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      { headers: { Authorization: `Bearer ${config.PAYSTACK_SECRET_KEY}` } }
    );

    const paymentData = response.data.data;

    if (paymentData.status === "success") {
      const order = await Order.findById(orderId).populate("user");
      
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }

      // ✅ CHECK IF ALREADY PROCESSED
      if (!order.isPaid) {
        order.isPaid = true;
        order.paidAt = Date.now();
        order.paymentResult = paymentData;
        
        // 1. Save the Order status
        await order.save();

        // 2. Reduce product stock(ONLY ON SUCCESSFUL PAYMENT)
        for (const item of order.orderItems) {
          const product = await Product.findById(item.product);
          if (product) {
            product.countInStock -= item.qty;
            if (product.countInStock < 0) product.countInStock = 0;
            await product.save();
          }
        }

        // 3. Try sending invoice
        try {
          const customerEmail = order.shipping?.email || order.user?.email;
          if (customerEmail) {
            await sendInvoiceEmail(order, customerEmail);
          }
        } catch (err) {
          console.error("❌ Invoice email failed:", err.message);
        }

        return res.json({
          status: "success",
          message: "Payment verified, stock updated, and invoice sent.",
          orderId: order._id,
          paidAt: order.paidAt,
        });
      } else {
        // If order was already marked as paid (prevents double stock reduction)
        return res.json({ 
          status: "success", 
          message: "Order was already processed.", 
          orderId: order._id 
        });
      }
    } else {
      return res.json({ status: "failed", paymentData });
    }
  } catch (error) {
    console.error("Paystack verify error:", error.response?.data || error.message);
    res.status(500).json({ error: "Payment verification failed" });
  }
});

export default Paystackrouter;
