// React hook'ları - component state ve lifecycle yönetimi için
import React, { useEffect, useState } from 'react';
// HTTP istekleri için axios library
import axios from 'axios';
// Router - URL parametreleri ve sayfa yönlendirme
import { useParams, Link } from 'react-router-dom';
// Loading spinner bileşeni
import Spinner from '../../components/Spinner';
// İkonlar - react-icons kütüphanesinden
import {AiOutlineEdit} from "react-icons/ai"
import {MdOutlineDelete} from "react-icons/md"
import {BsArrowLeft} from "react-icons/bs"

// ShowBooks bileşeni - tek kitap detayını gösterir
const ShowBooks = () => {
  // State: Kitap bilgilerini tutar
  const [book, setBook] = useState({});
  // State: Yükleme durumunu kontrol eder
  const [loading, setLoading] = useState(false);
  // URL'den kitap ID'sini alır (örn: /books/details/123)
  const { id } = useParams();

  // useEffect: Component mount olduğunda çalışır
  useEffect(() => {
    setLoading(true); // Yükleme başladı
    // Backend'den belirli ID'li kitabı getir
    axios
      .get(`http://127.0.0.1:3000/api/books/${id}`)
      .then((response) => {
        setBook(response.data); // Başarılıysa kitap verisini kaydet
        setLoading(false); // Yükleme bitti
      })
      .catch((error) => {
        console.log(error); // Hata varsa konsola yazdır
        setLoading(false); // Yükleme bitti
      });
  }, [id]); // id değişirse tekrar çalış

  return (
    // Ana container
    <div className='p-4'>
      {/* Üst navigasyon - geri butonu ve işlem butonları */}
      <div className='flex justify-between items-center mb-4'>
        {/* Ana sayfaya dön butonu */}
        <Link to='/' className='bg-sky-800 text-white px-4 py-1 rounded-lg flex items-center gap-2 hover:bg-sky-900'>
          <BsArrowLeft className='text-xl' />
          <span>Back</span>
        </Link>
        {/* Sağ taraf - düzenle ve sil butonları */}
        <div className='flex gap-2'>
          {/* Düzenle butonu */}
          <Link to={`/books/edit/${book._id}`} className='bg-yellow-600 text-white px-4 py-1 rounded-lg flex items-center gap-2 hover:bg-yellow-700'>
            <AiOutlineEdit className='text-xl' />
            <span>Edit</span>
          </Link>
          {/* Sil butonu */}
          <Link to={`/books/delete/${book._id}`} className='bg-red-600 text-white px-4 py-1 rounded-lg flex items-center gap-2 hover:bg-red-700'>
            <MdOutlineDelete className='text-xl' />
            <span>Delete</span>
          </Link>
        </div>
      </div>
      {/* Sayfa başlığı */}
      <h1 className='text-3xl my-4 font-bold'>Book Details</h1>
      {/* Conditional rendering - yükleme durumuna göre içerik */}
      {loading ? (
        // Yükleme durumunda spinner göster
        <div className='flex justify-center items-center h-32'>
          <Spinner />
        </div>
      ) : (
        // Kitap detayları kartı
        <div className='flex flex-col border-2 border-sky-400 rounded-xl w-fit p-6 bg-white shadow-lg'>
          {/* Kitap ID */}
          <div className='my-4'>
            <span className='text-xl mr-4 text-gray-500 font-semibold'>ID:</span>
            <span className='text-lg'>{book._id}</span>
          </div>
          {/* Kitap başlığı */}
          <div className='my-4'>
            <span className='text-xl mr-4 text-gray-500 font-semibold'>Title:</span>
            <span className='text-lg'>{book.title}</span>
          </div>
          {/* Yazar */}
          <div className='my-4'>
            <span className='text-xl mr-4 text-gray-500 font-semibold'>Author:</span>
            <span className='text-lg'>{book.author}</span>
          </div>
          {/* Yayın yılı - backend model field adı: publishedYear */}
          <div className='my-4'>
            <span className='text-xl mr-4 text-gray-500 font-semibold'>Published Year:</span>
            <span className='text-lg'>{book.publishedYear}</span>
          </div>
          {/* Oluşturulma tarihi - Türkçe format */}
          <div className='my-4'>
            <span className='text-xl mr-4 text-gray-500 font-semibold'>Created:</span>
            <span className='text-lg'>{new Date(book.createdAt).toLocaleDateString('tr-TR')}</span>
          </div>
          {/* Güncellenme tarihi - Türkçe format */}
          <div className='my-4'>
            <span className='text-xl mr-4 text-gray-500 font-semibold'>Updated:</span>
            <span className='text-lg'>{new Date(book.updatedAt).toLocaleDateString('tr-TR')}</span>
          </div>
        </div>
      )}
    </div>
  );
};

// Bileşeni dışarı aktar - App.jsx'te import edilebilsin
export default ShowBooks;