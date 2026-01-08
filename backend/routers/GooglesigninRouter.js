import express from 'express';
import passport from 'passport';
import jwt from 'jsonwebtoken';
import config from '../config.js';


const Googlerouter = express.Router();

Googlerouter.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

Googlerouter.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: 'http://localhost:8080/#/signin' }),
  (req, res) => {
    const token = jwt.sign(
      { _id: req.user._id, name: req.user.name, email: req.user.email },
      config.JWT_SECRET,
      { expiresIn: '30d' }
    );
    res.redirect(`http://localhost:8080/#/?token=${token}`);
  }
);

export default Googlerouter;
