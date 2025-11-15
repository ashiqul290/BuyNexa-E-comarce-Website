import React, { useEffect } from 'react'
import { NavLink } from 'react-router'


const CardCetagory = ({details}) => {

  return (
    <>
        <div>
        <div className="w-[180px] h-[180px] hover:shadow-[0_0_3px] duration-300 hover:shadow-gray-700">
        <NavLink to={details.navLink} className="w-full h-full " >
       <div className="flex justify-center">
         <img className='w-[120px] h-30' src={details.img} alt="not requred img" />
       </div>
        <h2 className='text-center font-[500] text-gray-700 text-[16px] px-5 '>{details.title}</h2>
        </NavLink>
        </div>
           
        </div>
   
    </>
  )
}

export default CardCetagory