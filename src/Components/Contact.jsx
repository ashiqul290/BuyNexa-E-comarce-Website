import React from 'react'
import Navbar from './Navbar'

const Contact = () => {
  return (
    <>
     <Navbar />
    <div className='text-center my-5 font-bold text-3xl'>Contact Page</div>

   <div className=" mt-5 flex gap-5 justify-around">
     <div className='w-20 h-20 bg-gray-500'></div>
    <div className='w-20 h-20 bg-blue-500'></div>
    <div className='w-20 h-20 bg-yellow-500'></div>
    <div className='w-20 h-20 bg-cyan-500'></div>
    <div className='w-20 h-20 bg-fuchsia-500'></div>
    
   </div>
    
    </>
  )
}

export default Contact