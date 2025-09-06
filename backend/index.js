import express from 'express';
import { config,mongoDBURL } from './config.js';
import mongoose from 'mongoose';
import Book from './models/bookModel.js';
import booksRouter from './router/booksRouter.js';
import cors from 'cors';


const app = express();
app.use(express.json());

app.use(cors());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/api', booksRouter);




app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
});

mongoose.connect(mongoDBURL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));