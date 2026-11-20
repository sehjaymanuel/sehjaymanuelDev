import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    orderItems: [
      {
        name: { type: String, required: true },
        image: { type: String, required: true },
        price: { type: Number, required: true },
        qty: { type: Number, required: true },
        size: { type: String, required: true },
        color: { type: String, required: true },
        product: {
          type: mongoose.Schema.Types.ObjectId,//connection to the products
          ref: 'Product',
          required: true,
          index: true, // ⚡ 1. Added Index: Instantly fetches a specific user's purchase history
        },
      },
    ],
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    shipping: {
      name:  { type: String, required: true },
      email:  { type: String, required: true },
      phone: { type: String, required: false },
      address: { type: String, required: true },
      city: { type: String, required: true },
      postalCode: { type: String, required: true },
      country: { type: String, required: true },
    },
    payment: {
      paymentMethod: { type: String, required: true },
      paymentResult: {
        orderID: String,
        payerID: String,
        paymentID: String,
      },
    },
    itemsCount: { type: Number, required: true },
    itemsPrice: { type: Number, required: true },
    taxPrice: { type: Number, required: true },
    shippingPrice: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
    isPaid: { type: Boolean, default: false },
    paidAt: Date,
    isDelivered: { type: Boolean, default: false },
    deliveredAt: Date,
  },
  {
    timestamps: true,
  }
);
// ⚡ 2. Added Index: Speeds up sorting orders by "Newest First" for users and admins
orderSchema.index({ createdAt: -1 });

const Order = mongoose.model('Order', orderSchema);
export default Order;



//The 2 Strategic Indexes to Add
//user (High Priority): When a customer clicks on "My Orders", your controller runs something like Order.find({ user: req.user._id }). An index here stops MongoDB from scanning every single receipt in your database just to find one person's orders.

//createdAt (Medium/High Priority): E-commerce dashboards always show the most recent orders first. Adding a descending index on your timestamp ensures your dashboard doesn't lag as your store gains sales.