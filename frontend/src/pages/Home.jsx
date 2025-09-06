import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import {AiOutlineEdit} from "react-icons/ai"
import {BsInfoCircle} from "react-icons/bs"
import {MdOutlineAddBox,MdOutlineDelete} from "react-icons/md"
import Spinner from '../../components/Spinner'

const Home = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        axios.get('http://127.0.0.1:3000/api/books')
            .then(response => {
                setBooks(response.data.data);
                setLoading(false);
            })
            .catch(error => {
                console.error('There was an error fetching the books!', error);
                setLoading(false);
            });
    }, []);
  return (
    <div className='p-4'>
        <div className='flex justify-between items-center mb-4'>
            <h1 className='text-2xl my-8 font-bold'>Book List</h1>
            <Link to="/books/create" >
              <MdOutlineAddBox className='bg-blue-500 text-white px-4 py-2 rounded' />
            </Link>
        </div>
        {loading ? ( 
                <Spinner />
        ) : (
            <table className='w-full border-collapse border border-gray-300'>
                <thead>
                    <tr>
                        <th className='border border-gray-300 p-2'>No</th>
                        <th className='border border-gray-300 p-2'>Title</th>
                        <th className='border border-gray-300 p-2'>Author</th>
                        <th className='border border-gray-300 p-2'>Published Year</th>
                        <th className='border border-gray-300 p-2'>Operations</th>
                    </tr>
                </thead>
                <tbody>
                    {books.map((book, index) => (
                        <tr key={book._id} className={index % 2 === 0 ? 'bg-gray-100' : ''}>
                            <td className='border border-gray-300 p-2 text-center'>{index + 1}</td>
                            <td className='border border-gray-300 p-2'>{book.title}</td>
                            <td className='border border-gray-300 p-2'>{book.author}</td>
                            <td className='border border-gray-300 p-2'>{book.publishedYear}</td>
                            <td className='border border-gray-300 p-2'>
                                <div className='flex justify-center gap-2'>
                                    <Link to={`/books/details/${book._id}`}>
                                        <BsInfoCircle className='text-2xl text-green-600 hover:text-green-800 cursor-pointer' />
                                    </Link>
                                    <Link to={`/books/edit/${book._id}`}>
                                        <AiOutlineEdit className='text-2xl text-yellow-600 hover:text-yellow-800 cursor-pointer' />
                                    </Link>
                                    <Link to={`/books/delete/${book._id}`}>
                                        <MdOutlineDelete className='text-2xl text-red-600 hover:text-red-800 cursor-pointer' />
                                    </Link>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        )}
    </div>
  )
}

export default Home