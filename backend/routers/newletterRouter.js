import express from "express";
import expressAsyncHandler from "express-async-handler";
import Newsletter from "../models/newsletterModel.js";
import { sendEmail } from "../utils.js";



const newsletterRouter = express.Router();

newsletterRouter.post("/", expressAsyncHandler(async (req, res) => {
  const { email } = req.body || {};

  if (!email) {
    return res.status(400).send({ message: "Email is required" });
  }
  

  const existing = await Newsletter.findOne({ email: email.toLowerCase().trim() });
  if (existing) {
    return res.status(400).send({ message: "Already subscribed" });
  }

  const subscription = new Newsletter({ email: email.toLowerCase().trim() });

  try {
    await subscription.save();
     // ✅ Send welcome email
    await sendEmail({
      to: subscription.email,
      subject: "Welcome to our Newsletter 🎉",
      text: "Thanks for subscribing! You'll now receive updates from us.",
      html: `
        <h2>Welcome to Palum Newsletter 🎉</h2>
        <p>Hi there!</p>
        <p>Thanks for subscribing. You’ll now be the first to know about new arrivals, discounts, and exclusive offers!</p>
        <br/>
        <p>–  Team Palum</p>
      `,
    });
    res.status(201).send({ message: "Subscribed successfully", email: subscription.email });
  } catch (err) {
    // handle duplicate key error if index exists
    if (err.code === 11000) {
      return res.status(400).send({ message: "Already subscribed" });
    }
    console.error("Newsletter save error:", err);
    res.status(500).send({ message: "Internal server error" });
  }
}));

newsletterRouter.get("/", expressAsyncHandler(async (req, res) => {
  const subscribers = await Newsletter.find({}).sort({ createdAt: -1 });
  res.send(subscribers);
}));





// 📩 Send newsletter to all subscribers
newsletterRouter.post(
  "/sendmessage",
  expressAsyncHandler(async (req, res) => {
    const { subject, message } = req.body;

    if (!subject || !message) {
      return res.status(400).send({ message: "Subject and message are required" });
    }

    const subscribers = await Newsletter.find({});
    if (subscribers.length === 0) {
      return res.status(400).send({ message: "No subscribers found" });
    }

    // loop and send to each subscriber
    for (const sub of subscribers) {
      try {
        await sendEmail({
          to: sub.email,
          subject,
          text: message,
          html: `<p>${message}</p>`,
        });
      } catch (err) {
        console.error(`Failed to send to ${sub.email}`, err.message);
      }
    }

    res.send({ message: `Newsletter sent to ${subscribers.length} subscribers.` });
  })
);

export default newsletterRouter;
