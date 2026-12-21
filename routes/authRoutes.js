import express from 'express';
import jwt from 'jsonwebtoken';

import { validatelogin, validsingup } from '../utiles/validateter.js';

const router = express.Router();

router.get('/login', (req, res) => {
  try {
    res.render('login.ejs', { isLoggedIn: false });
  } catch (err) {
    res.send(err.message);
  }
});

router.post('/login', validatelogin, (req, res) => {
  try {
    console.log(req.user);
    console.log(req.user._id);
    const token = jwt.sign({ userId: req.user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.cookie('token', token, {
      maxAge: 24 * 60 * 60 * 1000,
    });
    res.redirect('/home');
  } catch (err) {
    res.send(err.message);
  }
});

router.get('/singup', (req, res) => {
  try {
    res.render('signup.ejs', { isLoggedIn: false, name: 'namef', username: '@username' });
  } catch (err) {
    res.send(err.message);
  }
});

router.post('/singup', validsingup, async (req, res) => {
  try {
    console.log('validate singupcalled inside index');

    const token = jwt.sign({ userId: req.userId }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.cookie('token', token, {
      maxAge: 24 * 60 * 60 * 1000,
    });
    console.log('tocken secussefully created' + token);
    res.redirect('/home');
  } catch (err) {
    res.send(err.message);
  }
});

router.post('/logout', (req, res) => {
  try {
    res.clearCookie('token');
    res.redirect('/login');
  } catch (err) {
    res.send(err.message);
  }
});
export default router;
