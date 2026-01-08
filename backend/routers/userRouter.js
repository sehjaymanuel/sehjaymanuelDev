import crypto from 'crypto';
import express from 'express';



import User from '../models/userModel.js';
import { generateToken, isAuth, sendEmail } from '../utils.js';
import expressAsyncHandler from 'express-async-handler';


const userRouter = express.Router();


// GET route to serve the reset password form
// Token validation endpoint (instead of HTML-serving GET route)
userRouter.get(
  '/reset-password/:token/validate',
  expressAsyncHandler(async (req, res) => {
    try {
      // Hash the token to compare with stored hash
      const hashedToken = crypto
        .createHash('sha256')
        .update(req.params.token)
        .digest('hex');

      // Find user with valid reset token
      const user = await User.findOne({
        resetPasswordToken: hashedToken,
        resetPasswordExpires: { $gt: Date.now() }
      });

      if (!user) {
        return res.status(400).json({ 
          valid: false,
          message: 'Invalid or expired token' 
        });
      }

      // Return token validation success
      res.json({ 
        valid: true,
        message: 'Token is valid',
        email: user.email
      });

    } catch (error) {
      console.error('❌ Reset password token validation error:', error);
      res.status(500).json({ 
        valid: false,
        message: 'Server error during token validation' 
      });
    }
  })
);
// Forgot password (POST)
// Forgot password (POST) - JavaScript version
userRouter.post(
  "/forgot-password",
  expressAsyncHandler(async (req, res) => {
    try {
      const { email } = req.body;
      
      if (!email) {
        return res.status(400).send({ 
          message: "Email is required" 
        });
      }

      console.log('🔍 Looking for user with email:', email);
      
      const user = await User.findOne({ email: email });
      
      if (!user) {
        console.log('❌ User not found for email:', email);
        return res.status(200).send({ 
          message: "If the email exists, a reset link has been sent" 
        });
      }

      console.log('✅ User found:', user.email);

      // Use the model method to create reset token
      // In JavaScript, we can call the method directly
      const resetToken = user.createResetPasswordToken();
      await user.save();

      try {
        const resetUrl = `http://localhost:8080/#/reset-password/${resetToken}`;
        
        console.log('📧 Attempting to send email to:', user.email);
        
        await sendEmail({
          to: user.email,
          subject: "Password Reset Request - PALUM",
          text: `Click here to reset your password: ${resetUrl}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2>Password Reset Request</h2>
              <p>You requested a password reset for your PALUM account.</p>
              <p>Click the button below to reset your password:</p>
              <a href="${resetUrl}" 
                 style="background-color: #007bff; color: white; padding: 12px 24px; 
                        text-decoration: none; border-radius: 4px; display: inline-block;">
                Reset Password
              </a>
              <p>This link will expire in 1 hour.</p>
              <p>If you didn't request this, please ignore this email.</p>
              <hr>
              <p><small>Or copy and paste this link in your browser:<br>${resetUrl}</small></p>
            </div>
          `
        });

        console.log('✅ Email sent successfully to:', user.email);

        res.status(200).send({ 
          message: "If the email exists, a reset link has been sent" 
        });

      } catch (emailError) {
        console.error('❌ Email sending failed:', emailError.message);
        
        // Reset the token if email fails
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;
        await user.save({ validateBeforeSave: false });
        
        res.status(500).send({ 
          message: "Error sending email. Please try again." 
        });
      }

    } catch (error) {
      console.error('❌ Forgot password error:', error);
      res.status(500).send({ 
        message: "An error occurred. Please try again." 
      });
    }
  })
);

// Reset password - UPDATED with model method
userRouter.post(
  '/reset-password/:token',
  expressAsyncHandler(async (req, res) => {
    try {
      const { password, confirmPassword } = req.body;

      // 1. Basic validation
      if (!password || password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters long' });
      }
      if (password !== confirmPassword) {
        return res.status(400).json({ message: 'Passwords do not match' });
      }

      // 2. Hash the token from URL
      const hashedToken = crypto
        .createHash('sha256')
        .update(req.params.token)
        .digest('hex');

      // 3. Find user with matching token & not expired
      const user = await User.findOne({
        resetPasswordToken: hashedToken,
        resetPasswordExpires: { $gt: Date.now() },
      });

      if (!user) {
        return res.status(400).json({ message: 'Invalid or expired token' });
      }

      // 4. Update password & clear reset fields
      user.password = password;
      user.resetPasswordToken = undefined;
      user.resetPasswordExpires = undefined;
      user.passwordChangedAt = Date.now();

      await user.save();

      // 5. Respond with user + new token
      res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        token: generateToken(user),
        message: 'Password has been reset successfully',
      });
    } catch (error) {
      console.error('❌ Reset password error:', error);
      res.status(500).json({ message: 'An error occurred while resetting password' });
    }
  })
);






//getting all users
userRouter.get(
  "/",
  expressAsyncHandler(async (req, res) => {
    const users = await User.find();
    res.send(users);
  })
);




/*userRouter.get("/createadmin", expressAsyncHandler(async (req, res) => {
   
        const existingUser = await User.findOne({ email: 'admin@example.com' });
        if (existingUser) {
            return res.status(400).send({ message: "Admin already exists." });
        }
        const user = new User({
            name: 'admin',
            email: 'admin@example.com',
            password:'jsamazona',
            isAdmin: true,
        });
        const createdUser = await user.save();
        res.send(createdUser);
   
}));*/
userRouter.get("/createadmin", expressAsyncHandler(async (req, res) => {
    try {
        const existingUser = await User.findOne({ email: 'admin@example.com' });
        if (existingUser) {
            // Using return res.status is fine
            return res.status(400).send({ message: "Admin already exists." });
        }
        const user = new User({
            name: 'admin',
            email: 'admin@example.com',
            password: 'jsamazona', // Note: In a real app, you should hash this!
            isAdmin: true,
        });
        const createdUser = await user.save();
        res.send(createdUser);
    } catch (err) {
        throw err;
    }
}));

// router for signing in
userRouter.post('/signin', expressAsyncHandler(async (req, res) => {
  const { email, password } = req.body;
  console.log('Signin attempt:', email);

  const user = await User.findOne({ email });

  if (!user) {
    console.log('User not found');
    return res.status(401).send({ message: 'Invalid email or password' });
  }

  const isMatch = await user.matchPassword(password);
  console.log('Password match:', isMatch);

  if (!isMatch) {
    return res.status(401).send({ message: 'Invalid email or password' });
  }

  res.send({
    _id: user._id,
    name: user.name,
    email: user.email,
    isAdmin: user.isAdmin,
    token: generateToken(user),
  });
}));



userRouter.post('/register', expressAsyncHandler(async (req, res) => {
  const {name ,email , password } = req.body;
  console.log('Register attempt:', email);

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).send({ message: 'User already exists' });
  }

  // Create new user
  const user = new User({
    name,
    email,
    password, // Will be hashed in your model's pre-save middleware
  });

  const createdUser = await user.save();

  res.send({
    _id: createdUser._id,
    name: createdUser.name,
    email: createdUser.email,
    isAdmin: createdUser.isAdmin,
    token: generateToken(createdUser),
  });
}));

//update user
userRouter.put(
  '/:_id', 
  isAuth,
  expressAsyncHandler(async (req, res) => {
    const user = await User.findById(req.params._id);

    if (!user) {
      return res.status(404).send({ message: 'User NOT found' });
    }

    // Fix: Correct field mapping
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    if (req.body.password) {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();

    res.send({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      isAdmin: updatedUser.isAdmin,
      token: generateToken(updatedUser),
    });
  })
);




 

//to delete admin
userRouter.get('/deleteadmin', expressAsyncHandler(async (req, res) => {
  const result = await User.deleteOne({ email: 'admin@example.com' });
  res.send({ message: 'Admin deleted', result });
}));



export default userRouter;





 