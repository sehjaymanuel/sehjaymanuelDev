import mongoose, { Document, Model } from 'mongoose';
import bcryptjs from "bcryptjs";
import crypto from 'crypto';

const userSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    email: {
        type: String,
        required: true,
        index: true,
        unique: true,// ⚡ Keep this. It handles indexing and uniqueness all in one!
    },
   /* password: { 
        type: String, 
        required: true 
    },
    */
     password: {
      type: String,
      required: function () {
        // Password required only if NOT a Google user
        return !this.isGoogleUser;
      },
    },
    googleId: { 
        type: String,
        index: true, // ⚡ ADD THIS! Speeds up Google OAuth sign-ins instantly
        sparse: true // ⚡ ADD THIS! Ensures users without a Google ID (normal email signups) don't clash
    }, // 👈 Add this field
    isGoogleUser: { 
        type: Boolean, 
        default: false 
    },
    isAdmin: { 
        type: Boolean, 
        required: true, 
        default: false 
    },

    // --- TRACKING FIELDS ---
    lastActive: { type: Date, default: Date.now }, // 👈 Add this line

    
    // Add reset password fields
    resetPasswordToken: String,
    resetPasswordExpires: Date,
    passwordChangedAt: Date

}, {
    timestamps: true
});

// Method to compare password
userSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcryptjs.compare(enteredPassword, this.password);
}

// Pre-save middleware to hash password
/*userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) {
        return next();
    }
    
    try {
        const salt = await bcryptjs.genSalt(10);
        this.password = await bcryptjs.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});
*/

userSchema.pre('save', async function() {
    if (!this.isModified('password')) {
        return; // Just return, don't call next()
    }
    
    try {
        const salt = await bcryptjs.genSalt(10);
        this.password = await bcryptjs.hash(this.password, salt);
        // next() is NOT needed here anymore
    } catch (error) {
        // In an async hook, throwing an error 
        // automatically acts like next(error)
        throw error; 
    }
});
// Method to create reset password token
userSchema.methods.createResetPasswordToken = function() {
    // Generate token
    const resetToken = crypto.randomBytes(32).toString('hex');
    
    // Hash token and save to database
    this.resetPasswordToken = crypto
        .createHash('sha256')
        .update(resetToken)
        .digest('hex');
        
    // Set expiry (1 hour from now)
    this.resetPasswordExpires = Date.now() + 3600000;
    
    // Return the plain token (for email)
    return resetToken;
};

// Method to verify reset token
userSchema.methods.verifyResetToken = function(token) {
    const hashedToken = crypto
        .createHash('sha256')
        .update(token)
        .digest('hex');
        
    return this.resetPasswordToken === hashedToken && 
           this.resetPasswordExpires > Date.now();
};

const User = mongoose.model('User', userSchema);
export default User;