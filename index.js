import express from 'express';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';

import connectDB from './config/database.js';

import authRoutes from './routes/authRoutes.js';
import blogRoutes from './routes/blogRoutes.js';

import { valadatetocken } from './utiles/validateter.js';

dotenv.config();

const app = express();
const PORT = 8000;

// Middlewares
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

app.use('/', authRoutes);

app.use('/', blogRoutes);

app.use((req, res) => {
  res.status(404).send('404 Not Found');
});
app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  await connectDB();
});
