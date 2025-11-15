import React, { useEffect } from 'react'
import Container from './Container'
import CardForYou from './Ui/CardForYou'
import Navbar from './Navbar'
import imgForYou1 from '../assets/img_OnSale/f61097722b66e6f546c2bec4a7ac9eb0.jpg_400x400q80.jpg_.avif'
import imgForYou2 from '../assets/img_OnSale/Sfc00003ba2cb4958bf88105d1084d661X.jpg_200x200q80.jpg_.webp'
import imgForYou3 from '../assets/img_OnSale/31353b193d4d2a4a641adb9be869d082.jpg_200x200q80.jpg_.webp'
import imgForYou4 from '../assets/img_OnSale/S9e9603a5d0e947649964ea663da8d153a.png_400x400q80.png_.avif'
import imgForYou5 from '../assets/img_OnSale/96c83408f63973005908547b1c120235.png_400x400q80.png_.avif'
import imgForYou6 from '../assets/img_OnSale/S1a970aadfb444c14914d4629bc9a3857o.jpg_400x400q80.jpg_.avif'
import imgForYou7 from '../assets/img_OnSale/f61097722b66e6f546c2bec4a7ac9eb0.jpg_400x400q80.jpg_.avif'
import { useLocation } from 'react-router'

const AllDetailsProdect = () => {
     
  let ProdectItem = [
        {
            img:imgForYou1,
            title: `realme C71 6GB/128GB | 6300mAh Battery + 45W Fast Charge | 120Hz & IP64 Dust & Water Resistance`,
            price:'৳14,949',
            del:'star5',
            ret:'(5.2)'
        },
        {
            img:imgForYou2,
            title: `Men's White Color Alphabet "M" T-Shirt – Half Sleeve, Round Neck, Stylish & Comfortable Casual Wear`,
            price:'৳ 80',
            star4:'star4',
            ret:'(4.6)'
        },
        {
            img:imgForYou3,
            title: `AirPods Pro 2nd Generation Wireless Charging wireless Earbuds`,
            price:'৳ 495',
            del:'star5',
            ret:'(5.0)'
        },
        {
            img:imgForYou4,
            title: `Vaseline Gluta Hya Dewy Radiance Serum in Lotion 200ml`,
            price:'৳ 499',
            del:'star5',
            ret:'(5.8)'
        },
        {
            img:imgForYou5,
            title: `Studio X Clean & Strong Shampoo for Men 175ml(50% off)`,
            price:'৳ 125',
            star4:'star4',
            ret:'(4.6)'
        },
        {
            img:imgForYou6,
            title: `Yes Synthetic Detergent Powder Lemon 1 kg.`,
            price:'৳ 86',
            star4:'star4',
            ret:'(4.9)'
        },
       
        {
            img:imgForYou1,
            title: `realme C71 6GB/128GB | 6300mAh Battery + 45W Fast Charge | 120Hz & IP64 Dust & Water Resistance`,
            price:'৳14,949',
            del:'star5',
            ret:'(5.2)'
        },
        {
            img:imgForYou2,
            title: `Men's White Color Alphabet "M" T-Shirt – Half Sleeve, Round Neck, Stylish & Comfortable Casual Wear`,
            price:'৳ 80',
            star4:'star4',
            ret:'(4.6)'
        },
        {
            img:imgForYou3,
            title: `AirPods Pro 2nd Generation Wireless Charging wireless Earbuds`,
            price:'৳ 495',
            del:'star5',
            ret:'(5.0)'
        },
        {
            img:imgForYou4,
            title: `Vaseline Gluta Hya Dewy Radiance Serum in Lotion 200ml`,
            price:'৳ 499',
            del:'star5',
            ret:'(5.8)'
        },
        {
            img:imgForYou5,
            title: `Studio X Clean & Strong Shampoo for Men 175ml(50% off)`,
            price:'৳ 125',
            star4:'star4',
            ret:'(4.6)'
        },
        {
            img:imgForYou6,
            title: `Yes Synthetic Detergent Powder Lemon 1 kg.`,
            price:'৳ 86',
            star4:'star4',
            ret:'(4.9)'
        },
       
        {
            img:imgForYou1,
            title: `realme C71 6GB/128GB | 6300mAh Battery + 45W Fast Charge | 120Hz & IP64 Dust & Water Resistance`,
            price:'৳14,949',
            del:'star5',
            ret:'(5.2)'
        },
        {
            img:imgForYou2,
            title: `Men's White Color Alphabet "M" T-Shirt – Half Sleeve, Round Neck, Stylish & Comfortable Casual Wear`,
            price:'৳ 80',
            star4:'star4',
            ret:'(4.6)'
        },
        {
            img:imgForYou3,
            title: `AirPods Pro 2nd Generation Wireless Charging wireless Earbuds`,
            price:'৳ 495',
            del:'star5',
            ret:'(5.0)'
        },
        {
            img:imgForYou4,
            title: `Vaseline Gluta Hya Dewy Radiance Serum in Lotion 200ml`,
            price:'৳ 499',
            del:'star5',
            ret:'(5.8)'
        },
        {
            img:imgForYou5,
            title: `Studio X Clean & Strong Shampoo for Men 175ml(50% off)`,
            price:'৳ 125',
            star4:'star4',
            ret:'(4.6)'
        },
        {
            img:imgForYou6,
            title: `Yes Synthetic Detergent Powder Lemon 1 kg.`,
            price:'৳ 86',
            star4:'star4',
            ret:'(4.9)'
        },
       
        {
            img:imgForYou1,
            title: `realme C71 6GB/128GB | 6300mAh Battery + 45W Fast Charge | 120Hz & IP64 Dust & Water Resistance`,
            price:'৳14,949',
            del:'star5',
            ret:'(5.2)'
        },
        {
            img:imgForYou2,
            title: `Men's White Color Alphabet "M" T-Shirt – Half Sleeve, Round Neck, Stylish & Comfortable Casual Wear`,
            price:'৳ 80',
            star4:'star4',
            ret:'(4.6)'
        },
        
       
       
    ]
  return (
    <>
    <Navbar />
      <Container>
        <div className="mt-20 mb-5">
            
           
            <h2 className='text-[25px] font-[600] mt-5 text-gray-700'>Just For You</h2>
          <div className=" flex flex-wrap gap-5 justify-around mt-10">
             {
            ProdectItem.map((item)=>{
             return(
                 <CardForYou info={item}/>
             )
            })
           }
          </div>
           <div className=" text-center">
            <button className=' my-4 cursor-pointer focus:bg-green-600 duration-800 py-2 px-4 bg-blue-500 rounded-[10px] text-[20px] font-bold text-white'>LOAD MORE</button>
           </div>
        </div>
        </Container>  
    </>
  )
}

export default AllDetailsProdect