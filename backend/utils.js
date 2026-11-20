import config from "./config.js";
import User from "./models/userModel.js";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import PDFDocument from "pdfkit";


 export const generateToken =(user) =>{
    return jwt.sign({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
    },
      config.JWT_SECRET || 'somethingsecret', // fallback for development
    {
      expiresIn: '30d',
    }
  );
};

/*export const isAuth = (req, res, next) =>{
  const bearerTokens = req.headers.authorization;
  if(!bearerTokens){
   return  res.status(401).send({message: 'Token is not supplied'});
  
  }else{
    const token = bearerTokens.slice(7, bearerTokens.length);
    jwt.verify(token, config.JWT_SECRET,(err,data) =>{
      if (err) {
       return  res.status(401).send({ message :'invalid Token'});
      }else{
        req.user = data;
        next();
      }
    })
  }
}
*/


export const isAuth = (req, res, next) => {
  const bearerTokens = req.headers.authorization;
  if (!bearerTokens) {
    return res.status(401).send({ message: 'Token is not supplied' });
  } else {
    const token = bearerTokens.slice(7, bearerTokens.length);
    
    // Make this callback async to allow await inside
    jwt.verify(token, config.JWT_SECRET, async (err, data) => {
      if (err) {
        return res.status(401).send({ message: 'invalid Token' });
      } else {
        req.user = data;

        // --- UPDATE LAST ACTIVE HERE ---
        try {
          // Use findByIdAndUpdate to bypass pre-save hooks (like password hashing)
          await User.findByIdAndUpdate(req.user._id, { 
            lastActive: Date.now() 
          });
        } catch (error) {
          console.error("Error updating lastActive:", error);
          // We don't return res.status(500) here because we still want 
          // the user to access the site even if the timestamp update fails.
        }

        next();
      }
    });
  }
};



/*Is redis necessary in isAuth? Yes, highly recommended. If you leave it writing directly to MongoDB on
 every request, your database performance will drop under real-world usage. 
 Moving the throttling layer to Redis reduces your database write
  operations on active users by up to 95%, keeping your MongoDB tier completely 
free to handle actual orders and inventory changes!
*/

/*
export const isAuth = (req, res, next) => {
  const bearerTokens = req.headers.authorization;
  if (!bearerTokens) {
    return res.status(401).send({ message: 'Token is not supplied' });
  } else {
    const token = bearerTokens.slice(7, bearerTokens.length);
    
    jwt.verify(token, config.JWT_SECRET, async (err, data) => {
      if (err) {
        return res.status(401).send({ message: 'invalid Token' });
      } else {
        req.user = data;

        // --- ⚡ OPTIMIZED WITH REDIS DEBOUNCING ---
        try {
          const activeKey = `user:active:${req.user._id}`;
          
          // Check if we already logged them active recently
          const skippedRecently = await redis.get(activeKey);

          if (!skippedRecently) {
            // 1. It's been more than 5 minutes, update MongoDB
            await User.findByIdAndUpdate(req.user._id, { 
              lastActive: Date.now() 
            });

            // 2. Set a flag in Redis that expires in 5 minutes (300 seconds)
            await redis.set(activeKey, "active", { ex: 300 });
          }
        } catch (error) {
          // If Redis or Mongo fails, let the user pass anyway
          console.error("Error managing activity tracking:", error);
        }

        next();
      }
    });
  }
};
*/
//wasnt really used in my code
  export const protect = async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      // verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded._id).select("-password");
      next();
    } catch (error) {
      res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    res.status(401).json({ message: "Token is not supplied" });
  }
};

export const isAdmin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(401).send({ message: "Admin access denied" });
  }
};


export const sendEmail = async ({ to, subject, text, html }) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail", // or "hotmail", "yahoo", or use custom SMTP
      auth: {
        user: config.EMAIL_USER, // your email
        pass: config.EMAIL_PASS, // app password
      },
    });

    const mailOptions = {
      from: `"PALUM" <${config.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    };

    await transporter.sendMail(mailOptions);
    console.log(`📧 Email sent to ${to}`);
  } catch (err) {
    console.error("Email sending error:", err);
    throw new Error("Failed to send email");
  }
};

export const sendEmails = async ({ to, subject, text, html }) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: config.EMAIL_USER,
        pass: config.EMAIL_PASS,
      },
      // Add these configurations to fix socket issues
      pool: true, // Use connection pooling
      maxConnections: 5,
      maxMessages: 100,
      socketTimeout: 60000, // 60 seconds
      connectionTimeout: 60000, // 60 seconds
      greetingTimeout: 30000, // 30 seconds
      secure: false, // Use TLS
      tls: {
        rejectUnauthorized: false // For development, remove in production
      },
      debug: true, // Enable debug mode to see what's happening
      logger: true
    });

    const mailOptions = {
      from: `"PALUM" <${config.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
      // Add priority header
      headers: {
        'X-Priority': '1',
        'X-MSMail-Priority': 'High',
        'Importance': 'high'
      }
    };

    console.log(`Attempting to send email to: ${to}`);
    const result = await transporter.sendMail(mailOptions);
    console.log(`📧 Email sent to ${to}`, result.messageId);
    return result;
  } catch (err) {
    console.error("Email sending error details:", {
      message: err.message,
      code: err.code,
      command: err.command
    });
    throw new Error("Failed to send email");
  }
};



export const sendInvoiceEmail = async (order, userEmail) => {
  try {
    const doc = new PDFDocument({ margin: 50 });

    // Collect PDF into a buffer
    const chunks = [];
    const pdfBufferPromise = new Promise((resolve, reject) => {
      doc.on("data", (chunk) => chunks.push(chunk));
      doc.on("end", () => resolve(Buffer.concat(chunks)));
      doc.on("error", reject);
    });

    // ===== PDF Content =====
    doc.fontSize(22).text("🧾 Invoice", { align: "center" });
    doc.moveDown();

    // Order & Customer Info
    doc.fontSize(14).text(`Order ID: ${order._id}`);
    doc.text(`Customer: ${order.shipping.name}`);
    doc.text(`Email: ${order.shipping.email}`);
    if (order.shipping.phone) doc.text(`Phone: ${order.shipping.phone}`);
    doc.text(`Address: ${order.shipping.address}, ${order.shipping.city}`);
    doc.text(`${order.shipping.postalCode}, ${order.shipping.country}`);
    doc.moveDown();

    // Payment info
    doc.text(`Payment Method: ${order.payment.paymentMethod}`);
    if (order.isPaid) {
      doc.text(`Paid At: ${new Date(order.paidAt).toLocaleString()}`);
    } else {
      doc.text("Not Paid");
    }
    doc.moveDown();

    // Items
    doc.fontSize(16).text("Items:", { underline: true });
    doc.moveDown(0.5);

    order.orderItems.forEach((item, idx) => {
      doc.fontSize(12).text(
        `${idx + 1}. ${item.name} (${item.size}, ${item.color}) - ${item.qty} x ₦${item.price} = NGN${item.qty * item.price}`
      );
    });

    doc.moveDown();

    // Summary
    doc.fontSize(14).text(`Items: NGN${order.itemsPrice}`);
    doc.text(`Tax: NGN${order.taxPrice}`);
    doc.text(`Shipping: NGN${order.shippingPrice}`);
    doc.moveDown();
    doc.fontSize(16).text(`TOTAL: NGN${order.totalPrice}`, { align: "right" });

    // Finish PDF
    doc.end();

    // Await the buffer
    const pdfBuffer = await pdfBufferPromise;

    // ===== Email Send =====
    const transporter = nodemailer.createTransport({
      service: "gmail", // change if using another SMTP
      auth: {
        user: config.EMAIL_USER,
        pass: config.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"PALUM" <${config.EMAIL_USER}>`,
      to: userEmail,
      subject: `Invoice for Order ${order._id}`,
      text: "Thank you for your purchase! Your invoice is attached.",
      attachments: [
        {
          filename: `invoice-${order._id}.pdf`,
          content: pdfBuffer, // ✅ Native Node.js Buffer
          contentType: "application/pdf",
        },
      ],
    });

    console.log("✅ Invoice email sent to", userEmail);
  } catch (err) {
    console.error("❌ Error sending invoice:", err.message);
  }
};
