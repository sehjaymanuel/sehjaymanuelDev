import axios from "axios";
import express from "express";
import config from "../config.js";
import Order from "../models/orderModel.js";
import { sendInvoiceEmail } from "../utils.js";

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

      order.isPaid = true;
      order.paidAt = Date.now();
      order.paymentResult = paymentData;
      await order.save();

      // ✅ Try sending invoice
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
        message: "Order updated & invoice attempt made",
        orderId: order._id,
        paidAt: order.paidAt,
      });
    } else {
      return res.json({ status: "failed", paymentData });
    }
  } catch (error) {
    console.error("Paystack verify error:", error.response?.data || error.message);
    res.status(500).json({ error: "Payment verification failed" });
  }
});





export default Paystackrouter;
