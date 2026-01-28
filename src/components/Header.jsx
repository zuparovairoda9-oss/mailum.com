import React from 'react'
import { IoCopyOutline } from "react-icons/io5"

const Header = () => {
  return (
    <div className='bg-green-700 w-4/4 h-72 border rounded-2xl p-16 m-5 text-white'>
      <div className='text-center flex flex-col gap-5'>
        <h2 className='text-4xl font-semibold'>You Have Different Questions?</h2>
        <p className='text-gray-200'>Our team will answer all your questions, get in touch if you need more help</p>
        <div className='flex items-center gap-2 py-2 px-3 mt-5 bg-green-600 shadow-md w-fit m-auto border rounded-md border-transparent'>
          <p>info@Mailum.com</p>
          <IoCopyOutline />
        </div>
      </div>
    </div>
  )
}

export default Header