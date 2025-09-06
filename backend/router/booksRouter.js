import express from 'express';
import Book from '../models/bookModel.js';
import e from 'express';

const router = express.Router();

router.get('/books', async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json({
      count: books.length,
      data: books
    });
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/books/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.status(200).json(book);
  } catch (error) {
    console.error('Error fetching book:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/books', async (req, res) => {
  const { title, author, publishedYear } = req.body;

  try {
    if (!title || !author || !publishedYear) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const newBook = new Book({ title, author, publishedYear });
    await newBook.save();
    res.status(201).json(newBook);
  } catch (error) {
    console.error('Error creating book:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/books/:id', async (req, res) => {
  const { id } = req.params;
  const { title, author, publishedYear } = req.body;

  try {
    const book = await Book.findByIdAndUpdate(id, { title, author, publishedYear }, { new: true });
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.status(200).json(book);
  } catch (error) {
    console.error('Error updating book:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/books/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const book = await Book.findByIdAndDelete(id);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting book:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;