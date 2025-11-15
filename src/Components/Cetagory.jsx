import React, { useEffect } from 'react'
import Container from './Container'
import CardCetagory from './Ui/CardCetagory'
import imgCategories1 from '../assets/Categories/2d122d794f24c55f0cccf73849010558.png_170x170q80.png_.avif'
import imgCategories2 from '../assets/Categories/b3655f36214633e1816b367e1ebc2c77.jpg_170x170q80.jpg_.avif'
import imgCategories3 from '../assets/Categories/79b12a35c65468f3c4e336fc75bd01e6.jpg_170x170q80.jpg_.avif'
import imgCategories4 from '../assets/Categories/4a52e6977348872fd8c5d180172946be.jpg_170x170q80.jpg_.avif'
import imgCategories5 from '../assets/Categories/6fe67ab22e7de52a0565a571910465d6.jpg_170x170q80.jpg_.avif'
import imgCategories6 from '../assets/Categories/Sa601711f7b234e6c9240d66de7df67a8B.jpg_170x170q80.jpg_.avif'
import imgCategories7 from '../assets/Categories/763789434bec54163d9514271d804746.jpg_170x170q80.jpg_.avif'
import imgCategories8 from '../assets/Categories/ae0b4aee01e4c25f6203dd082b376f96.jpg_170x170q80.jpg_.avif'
import imgCategories9 from '../assets/Categories/Se706a3529e2d4a439dfea9793d275460U.jpg_170x170q80.jpg_.avif'
import imgCategories10 from '../assets/Categories/709eb959255bacab656be55aeb75c244.jpg_170x170q80.jpg_.avif'
import imgCategories11 from '../assets/Categories/f2a2594a9e149d9f13dfdaf3d8d1f443.jpg_170x170q80.jpg_.avif'
import imgCategories12 from '../assets/Categories/779c393480f14796d1ef74258771b01c.jpg_170x170q80.jpg_.avif'
import imgCategories13 from '../assets/Categories/74efc57cb85f79b1a3c217121a378a27.jpg_170x170q80.jpg_.avif'
import imgCategories14 from '../assets/Categories/S44450c2d962b47f2ab90cc69cd27bb1aR.jpg_170x170q80.jpg_.avif'



const Cetagory = () => {
 
  let info = [
    {
      img: imgCategories1,
      title: 'Margarine & Spread',
      navLink:'/Margarine-&-Spread',
    },
    {
      img: imgCategories2,
      title: 'Pools',
      navLink:'/Margarine-&-Spread',
    },
    {
      img: imgCategories3,
      title: 'Beans & Chickpeas',
      navLink:'/Margarine-&-Spread',
    },
    {
      img: imgCategories4,
      title: 'Magnet & Felt Playboards',
      navLink:'/Margarine-&-Spread',
    },
    {
      img: imgCategories5,
      title: 'Digital Downloads',
      navLink:'/Margarine-&-Spread',
    },
    {
      img: imgCategories6,
      title: 'Womens Fashion',
      navLink:'/Margarine-&-Spread',
    },
    {
      img: imgCategories7,
      title: 'Goat',
      navLink:'/Margarine-&-Spread',
    },
    {
      img: imgCategories8,
      title: 'Kitchen Fittings',
      navLink:'/Margarine-&-Spread',
    },
    {
      img: imgCategories9,
      title: 'Womens Dress',
      navLink:'/Margarine-&-Spread',
    },
    {
      img: imgCategories10,
      title: 'Bedding Sets',
      navLink:'/Margarine-&-Spread',
    },
    {
      img:imgCategories11,
      title: 'Garden Hoses',
      navLink:'/Margarine-&-Spread',
    },
    {
      img:imgCategories12,
      title: ' Watches and Accessories',
      navLink:'/Margarine-&-Spread',
    },
    {
      img: imgCategories13,
      title: 'Pools',
      navLink:'/Margarine-&-Spread',
    },
    {
      img: imgCategories14,
      title: 'Bathroom Lighting',
      navLink:'/Margarine-&-Spread',
    },
  ]
  return (
    <>
    <Container>
      <h2 className='text-[25px] font-medium text-gray-700 my-8'>Categories</h2>
   
  <div className=" flex gap-1 flex-wrap w-full bg-white">
     {
       info.map((item)=>{
      return(
          <CardCetagory details={item}/>
      )

      })
     }
  </div>
    </Container>

    
    </>
  )
}

export default Cetagory