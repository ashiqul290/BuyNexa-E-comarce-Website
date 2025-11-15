import React from "react";
import Container from "./Container";
import OnSaleCard from "./Ui/OnSaleCard";
import imgQuick1 from '../assets/img_OnSale/f61097722b66e6f546c2bec4a7ac9eb0.jpg_400x400q80.jpg_.avif'
import imgQuick2 from '../assets/img_OnSale/Sfc00003ba2cb4958bf88105d1084d661X.jpg_200x200q80.jpg_.webp'
import imgQuick3 from '../assets/img_OnSale/31353b193d4d2a4a641adb9be869d082.jpg_200x200q80.jpg_.webp'
import imgQuick4 from '../assets/img_OnSale/S9e9603a5d0e947649964ea663da8d153a.png_400x400q80.png_.avif'
import imgQuick5 from '../assets/img_OnSale/96c83408f63973005908547b1c120235.png_400x400q80.png_.avif'
import imgQuick6 from '../assets/img_OnSale/S1a970aadfb444c14914d4629bc9a3857o.jpg_400x400q80.jpg_.avif'


const QuickDeal = () => {
    let Prodect = [
        {
            img:imgQuick1,
            title: `realme C71 6GB/128GB | 6300mAh Battery + 45W Fast Charge | 120Hz & IP64 Dust & Water Resistance`,
            price:'৳14,949',
            del:'৳15,999',
            ret:'-7%'
        },
        {
            img:imgQuick2,
            title: `Men's White Color Alphabet "M" T-Shirt – Half Sleeve, Round Neck, Stylish & Comfortable Casual Wear`,
            price:'৳ 80',
            del:'৳270',
            ret:'-70%'
        },
        {
            img:imgQuick3,
            title: `AirPods Pro 2nd Generation Wireless Charging wireless Earbuds`,
            price:'৳ 495',
            del:'৳2850',
            ret:'-83%'
        },
        {
            img:imgQuick4,
            title: `Vaseline Gluta Hya Dewy Radiance Serum in Lotion 200ml`,
            price:'৳ 499',
            del:'৳ 700',
            ret:'-29%'
        },
        {
            img:imgQuick5,
            title: `Studio X Clean & Strong Shampoo for Men 175ml(50% off)`,
            price:'৳ 125',
            del:'৳ 260',
            ret:'-52%'
        },
        {
            img:imgQuick6,
            title: `Yes Synthetic Detergent Powder Lemon 1 kg.`,
            price:'৳ 86',
            del:'৳ 150',
            ret:'-43%'
        },
    ]
  return (
    <>
      <Container>
        <div className=" my-10">
          <h2 className="text-[30px] text-black font-bold  my-4">Quick Deal</h2>
        <div className="w-full bg-white flex justify-between items-center px-2 py-2 border-b-[1px] border-gray-400">
            <h3 className="text-[20px] font-bold text-amber-900">On Sale Now</h3>
            <button className="text-[20px] font-bold text-amber-900 border border-amber-900 px-2 py-2 hover:bg-amber-900 hover:text-white duration-300 " >Shop All Product</button>
        </div>
        <div className="flex gap-2 py-3 bg-white">
            {
                Prodect.map((item)=>{
                   return(
                     <OnSaleCard  info={item} />
                   )

                })
            }
        </div>
        </div>
      </Container>
    </>
  );
};

export default QuickDeal;
