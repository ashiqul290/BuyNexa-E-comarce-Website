import React from 'react'
import { Link } from 'react-router'

const OnSaleCard = ({info}) => {
  let handleSelector = ()=>{
    alert('goods')
  }
  return (
    <Link to={'/reviwProductDress'}>
    <div  className='w-[210px] mt-5 cursor-pointer hover:shadow-[0_0_2px] hover:shadow-black duration-300 bg-white'>
       <div className=" h-[220px]">
        <img className='w-[100%]' src={info.img} alt="Prodect" />
       </div>
       <div className="px-1 mb-1">
        <div className="w-full h-13 overflow-hidden font-medium text-[16px]">
        <h3>{info.title}</h3>
       
       </div>
       <h3 className='font-bold text-[25px] text-amber-700 '>{info.price}</h3>
       <div className="text-[15px]">
        <del className='text-gray-700 '>{info.del}</del> <span className='font-bold'>{info.ret}</span>
       </div>
       </div>


    </div>
    </Link>
  )
}

export default OnSaleCard