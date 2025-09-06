import React from 'react'
import { Link } from 'react-router-dom';
import { useState } from 'react';
import BackButton from '../../components/BackButton';
import Spinner from '../../components/Spinner';
import axios from 'axios';
import  { useNavigate } from 'react-router-dom';

const CreateBooks = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publishedYear, setPublishedYear] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSaveBook = () => {
    if (!title || !author || !publishedYear) {
      alert('Please fill in all fields.');
      return;
    } 

    setLoading(true);
    axios
      .post('http://127.0.0.1:3000/api/books', {
        title,
        author,
        publishedYear,
      })
      .then((response) => {
        setLoading(false);
        navigate(`/books/details/${response.data._id}`);
      })
      .catch((error) => {
        setLoading(false);
        console.error(error);
      });
  };

  return (
    <div>
      <BackButton />
      <h1 className='text-2xl font-bold mb-4'>Create New Book</h1>
      <div className='flex flex-col gap-4'>
        <input
          type='text'
          placeholder='Title'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className='border p-2 rounded'
        />
        <input
          type='text'
          placeholder='Author'
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className='border p-2 rounded'
        />
        <input
          type='text'
          placeholder='Published Year'
          value={publishedYear}
          onChange={(e) => setPublishedYear(e.target.value)}
          className='border p-2 rounded'
        />
        <button
          onClick={handleSaveBook}
          className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700'
        >
          {loading ? <Spinner /> : 'Save Book'}
        </button>
      </div>
    </div>
  );
}

export default CreateBooks;