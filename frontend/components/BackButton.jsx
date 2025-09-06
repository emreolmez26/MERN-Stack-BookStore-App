import React from 'react'
import { Link } from 'react-router-dom'
import { BsArrowLeft } from 'react-icons/bs'

const BackButton = ({ destination = '/' }) => {
  return (
    <Link to={destination} className='flex items-center text-gray-600 hover:text-gray-800'>
      <BsArrowLeft className='mr-1' />
    </Link>
  )
}

export default BackButton