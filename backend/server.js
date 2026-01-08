import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import axios from 'axios';
import session from 'express-session';
import passport from 'passport';
import './passport.js';
import config from "./config.js";
import adminRouter from "./routers/adminRouter.js";
import categoryRouter from "./routers/categoriesRouter.js";
import dashboardRouter from "./routers/dashboardRouter.js";
import Googlerouter from "./routers/GooglesigninRouter.js";
import newsletterRouter from "./routers/newletterRouter.js";
import orderRouter from "./routers/orderRouter.js";
import Paystackrouter from "./routers/paystackRouter.js";
import productRouter from "./routers/ProductRouter.js";
import userRouter from "./routers/userRouter.js";
import visitorRouter from "./routers/visitorRouter.js";
import { blogItemsData } from './blogdata.js';







const connectDB = async () => {
    try {
        await mongoose.connect(config.MONGODB_URL, {
            serverSelectionTimeoutMS: 5000
        });
        console.log('Connected to MongoDB successfully');
    } catch (error) {
        console.error('MongoDB connection error:', error.message);
        // Retry connection after 5 seconds
        setTimeout(connectDB, 5000);
    }
};

// Attempt to connect to MongoDB
connectDB();

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());  // <-- Good practice to handle JSON bodies
app.use(bodyParser.json());
console.log('Starting server script...');


// ✅ Session setup (MUST come before passport)
// ✅ Session must come before passport
app.use(
  session({
    secret: config.SESSION_SECRET || 'secretkey',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false },
  })
);

// ✅ Passport
app.use(passport.initialize());
app.use(passport.session());









app.use('/api/users', userRouter);
app.use('/api/orders', orderRouter);
app.use('/api/products', productRouter);
app.use('/api/categories', categoryRouter);
app.use("/api/paystack", Paystackrouter);
app.use("/api/admin", adminRouter);
app.use("/api/visitors", visitorRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/newsletter", newsletterRouter);
app.use("/auth", Googlerouter);







// Routes
app.get('/api/blogItemsData', (req, res) => {
    console.log('Request received: GET /api/blogItemsData');
    res.send(blogItemsData);
});






app.post('/checkout', async (req, res) => {
    const { email, amount } = req.body;
    const url = 'https://api.paystack.co/transaction/initialize';

    try {
        const response = await axios.post(
            url,
            {
                email,
                amount, // amount should be in kobo (e.g. ₦1000 = 100000)
                currency: 'NGN', // Change to USD only if your Paystack account supports it
            },
            {
                headers: {
                    Authorization: `Bearer ${config.PAYSTACK_SECRET_KEY}`,
                },
            }
        );

        res.status(200).json(response.data);
    } catch (error) {
        console.error('Paystack error:', error.response?.data || error.message);
        res.status(500).json({ error: 'Payment initialization failed' });
    }
});

// Webhook (Paystack calls this after transaction)
app.post('/webhook', express.json(), async (req, res) => {
    const event = req.body;

    if (event.event === 'charge.success') {
        const reference = event.data.reference;
        console.log('Payment successful, verifying:', reference);

        try {
            // Verify payment with Paystack
            const verifyResponse = await axios.get(
                `https://api.paystack.co/transaction/verify/${reference}`,
                {
                    headers: {
                        Authorization: `Bearer ${config.PAYSTACK_SECRET_KEY}`,
                    },
                }
            );

            const paymentData = verifyResponse.data.data;

            if (paymentData.status === 'success') {
                console.log('✅ Payment verified successfully:', paymentData);

                // TODO: Save to DB (orders, payments, etc.)
                // Example:
                // await Order.updateOne(
                //   { reference: paymentData.reference },
                //   { isPaid: true, paidAt: Date.now(), paymentResult: paymentData }
                // );

            } else {
                console.log('Payment verification failed:', paymentData);
            }
        } catch (error) {
            console.error('Verification error:', error.response?.data || error.message);
        }
    }

    res.status(200).json({ success: true });
});


// Public key route
app.get('/api/paystack/publickey', (req, res) => {
  console.log("Public key request received");
  console.log("PAYSTACK_PUBLIC_KEY:", config.PAYSTACK_PUBLIC_KEY);
  res.send({ publicKey: config.PAYSTACK_PUBLIC_KEY });
});





app.use((err, req, res, next) => {
    const status = err.name && err.name === 'ValidationError'? 400: 500;
    res.status(status).send({ message: err.message });
})



// Start Server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
