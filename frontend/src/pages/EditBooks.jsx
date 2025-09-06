import React from 'react'
import { Link } from 'react-router-dom';
import { useState,useEffect } from 'react';
import Spinner from '../../components/Spinner';
import axios from 'axios';
import  { useNavigate, useParams } from 'react-router-dom';
import {BsArrowLeft} from "react-icons/bs"
import {AiOutlineSave} from "react-icons/ai"

const EditBooks = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publishedYear, setPublishedYear] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    axios.get(`http://127.0.0.1:3000/api/books/${id}`)
      .then((response) => {
        setTitle(response.data.title);
        setAuthor(response.data.author);
        setPublishedYear(response.data.publishedYear);
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        console.error(error);
      });
  }, [id]);

  const handleSaveBook = () => {
    if (!title || !author || !publishedYear) {
      alert('Lütfen tüm alanları doldurun!');
      return;
    } 

    setLoading(true);
    axios
      .put(`http://127.0.0.1:3000/api/books/${id}`, {
        title,
        author,
        publishedYear,
      })
      .then(() => {
        setLoading(false);
        alert('Kitap başarıyla güncellendi!');
        navigate(`/books/details/${id}`);
      })
      .catch((error) => {
        setLoading(false);
        alert('Güncelleme hatası!');
        console.error(error);
      });
  };

  return (
    <div className='p-4'>
      {/* Üst navigasyon - geri butonu */}
      <div className='flex justify-between items-center mb-4'>
        <Link to='/' className='bg-sky-800 text-white px-4 py-1 rounded-lg flex items-center gap-2 hover:bg-sky-900'>
          <BsArrowLeft className='text-xl' />
          <span>Back</span>
        </Link>
      </div>
      
      {/* Sayfa başlığı */}
      <h1 className='text-3xl my-4 font-bold'>Edit Book</h1>
      
      {loading ? (
        <div className='flex justify-center items-center h-32'>
          <Spinner />
        </div>
      ) : (
        <div className='flex flex-col border-2 border-sky-400 rounded-xl w-full max-w-md p-6 bg-white shadow-lg'>
          <div className='my-4'>
            <label className='text-xl mr-4 text-gray-700 font-semibold block mb-2'>Title:</label>
            <input
              type='text'
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className='border border-gray-300 px-4 py-2 w-full rounded-lg focus:outline-none focus:border-sky-500'
            />
          </div>
          
          <div className='my-4'>
            <label className='text-xl mr-4 text-gray-700 font-semibold block mb-2'>Author:</label>
            <input
              type='text'
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className='border border-gray-300 px-4 py-2 w-full rounded-lg focus:outline-none focus:border-sky-500'
            />
          </div>
          
          <div className='my-4'>
            <label className='text-xl mr-4 text-gray-700 font-semibold block mb-2'>Published Year:</label>
            <input
              type='number'
              value={publishedYear}
              onChange={(e) => setPublishedYear(e.target.value)}
              className='border border-gray-300 px-4 py-2 w-full rounded-lg focus:outline-none focus:border-sky-500'
            />
          </div>
          
          <button
            onClick={handleSaveBook}
            className='bg-green-600 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-green-700 mt-4'
            disabled={loading}
          >
            <AiOutlineSave className='text-xl' />
            <span>{loading ? 'Saving...' : 'Update Book'}</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default EditBooks;