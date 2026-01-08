import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import config from './config.js';
import User from './models/userModel.js';


passport.use(
  new GoogleStrategy(
    {
      clientID: config.GOOGLE_CLIENT_ID,
      clientSecret: config.GOOGLE_CLIENT_SECRET,
      callbackURL: 'http://localhost:3000/auth/google/callback',
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value || '';

        // 🔍 1. Check if user exists by email (not just googleId)
        let user = await User.findOne({ email });

        if (user) {
          // If user exists but doesn't have googleId yet, link it
          if (!user.googleId) {
            user.googleId = profile.id;
            user.isGoogleUser = true;
            await user.save();
          }
        } else {
          // 2. Create a new Google user if none exists
          user = await User.create({
            googleId: profile.id,
            name: profile.displayName,
            email,
            isGoogleUser: true,
          });
        }

        return done(null, user);
      } catch (err) {
        console.error('❌ Google Auth Error:', err);
        return done(err, null);
      }
    }
  )
);

passport.serializeUser((user, done) => done(null, user._id));

passport.deserializeUser(async (_id, done) => {
  try {
    const user = await User.findById(_id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

export default passport;





