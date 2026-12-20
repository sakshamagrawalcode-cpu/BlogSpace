import connectDB from './config/database.js';
import express from 'express';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import user from './models/user.js';
import mongoose from 'mongoose';
import Blog from './models/Blog.js';

import jwt from 'jsonwebtoken';

import { validatelogin, validsingup, valadatetocken } from './utiles/validateter.js';
dotenv.config();

const app = express();
const PORT = 3000;
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(cookieParser());

app.get('/', valadatetocken, async (req, res) => {
  try {

    res.redirect('/home');
  } catch (err) {
    console.error(err.message);
    res.status(401).send(err.message);
  }
});
app.post('/singup', validsingup, async (req, res) => {
  try {
        console.log('validate singupcalled inside index');

    const token = jwt.sign({ userId: req.userId }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.cookie('token', token, {
      maxAge: 24 * 60 * 60 * 1000,
    });
    console.log("tocken secussefully created"+token);
       res.redirect('/home');
  } catch (err) {
    console.log(err.message);
    res.send(err.message);
  }
});
app.get('/singup', (req, res) => {
  //signup form
  res.render('signup.ejs', { isLoggedIn: false, name: 'namef', username: '@username' });
});
app.post('/login', validatelogin, (req, res) => {
  //login form
  try {
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.cookie('token', token, {
      maxAge: 24 * 60 * 60 * 1000,
    });
    res.redirect('/');
  } catch (err) {
    console.log(err.message);
    res.send(err.message);
  }
});
app.get('/login', (req, res) => {
  res.render('login.ejs', { isLoggedIn: false });
});

app.get('/createBlog', valadatetocken, (req, res) => {
  //login form
  res.render('createBlog.ejs', { isLoggedIn: true, name: 'namef', username: '@username' });
});
app.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.redirect('/login');
});
app.get('/home', valadatetocken, async (req, res) => {
  try {
     console.log("tocken validated home is rendering ...");
      console.log('name : ' + req.user.name + 'username : ' + req.user.username);
      const blogs = await Blog.find({}).populate('author');
    res.render('home.ejs', { isLoggedIn: true, name: req.user.name, username: req.user.username ,blogs});
     console.log('name : ' + req.user.name + 'username : ' + req.user.username);
  } catch (err) {
    res.send(err.message);
    console.log('err');
  }
});
app.use((req, res) => {
  res.status(404).send('404 Not Found');
});
app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  await  connectDB();

});