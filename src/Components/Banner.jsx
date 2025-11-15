import React from "react";
import Container from "./Container";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import imgSlider1 from '../assets/img-adds/4e4d5eef-8d3b-48d2-adcb-2d8c82d03739_BD-1976-688.jpg_2200x2200q80.jpg_.avif'
import imgSlider2 from '../assets/img-adds/25d38e0e-8024-49b3-ad02-70b0e78c2e37_BD-1976-688.jpg_2200x2200q80.jpg_.avif'
import imgSlider3 from '../assets/img-adds/50b42f3b-5970-473a-a8e9-e5f818bdbace_BD-1976-688.jpg_2200x2200q80.jpg_.avif'
import imgSlider4 from '../assets/img-adds/62c1cc86-e315-4f0f-9f62-182ade5a6e54_BD-1976-688.jpg_2200x2200q80.jpg_.avif'
import imgSlider5 from '../assets/img-adds/79f3c144-ad2b-486c-94aa-f136a4385463_BD-1976-688.jpg_2200x2200q80.jpg_.avif'
import imgSlider6 from '../assets/img-adds/297b024a-c285-45b6-8719-218aa0ef1068_BD-1976-688.jpg_2200x2200q80.jpg_.avif'
import imgSlider7 from '../assets/img-adds/933d8b98-f055-474a-b101-0b47f8e2e28e_BD-1976-688.jpg_2200x2200q80.jpg_.avif'
import imgSlider8 from '../assets/img-adds/07329a49-fa5c-4d1b-b1f5-d6a4721cd858_BD-1976-688.jpg_2200x2200q80.jpg_.avif'
import imgSlider9 from '../assets/img-adds/e97ec5fe-837f-4acf-b632-0bbe1f408522_BD-1976-688.jpg_2200x2200q80.jpg_.avif'
import imgSlider10 from '../assets/img-adds/d22c73b1-d284-442c-af5d-54be1b3f1293_BD-1976-688.jpg_2200x2200q80.jpg_.avif'
import imgSlider11 from '../assets/img-adds/b8e59e7c-39a5-4219-8f9f-6330e4dabed7_BD-1976-688.jpg_2200x2200q80.jpg_.avif'
import imgSlider12 from '../assets/img-adds/4e4d5eef-8d3b-48d2-adcb-2d8c82d03739_BD-1976-688.jpg_2200x2200q80.jpg_.avif'

import imgRight1 from '../assets/img-adds/1087019_Rydo_Top_Right_Side_banner_Web_448_206.gif'
import imgRight2 from '../assets/img-adds/1274132_Building materials top rightside banner 4_.jpeg'
import imgRight3 from '../assets/img-adds/1308991_Gasstove under right side Banner web220_260.jpeg'
import imgRight4 from '../assets/img-adds/1303967_20-09-2025 Under Right side Banner Web 220_260.jpeg'


import imgOffer from '../assets/img-adds/1312402_Masher_Bazar_Top_slider_WEB_2.gif'

const Banner = () => {
  var settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    cssEase: "linear",
  };
  return (
    <>
      <div className="mb-5">
        <Container>
          <div className="flex gap-5 mt-30">
            <div className="w-[75%] ">
              <Slider {...settings}>
                <div className="">
                  <img
                    className="w-full h-[430px]"
                  src={imgSlider1}
                    alt=""
                  />
                </div>
                <div className="">
                  <img
                    className="w-full h-[430px]"
                    src={imgSlider2}
                    alt=""
                  />
                </div>
                <div className="">
                  <img
                    className="w-full h-[430px]"
                    src={imgSlider3}
                    alt="slider"
                  />
                </div>
                <div className="">
                  <img
                    className="w-full h-[430px]"
                    src={imgSlider4}
                    alt="slider"
                  />
                </div>
                <div className="">
                  <img
                    className="w-full h-[430px]"
                    src={imgSlider5}
                    alt="slider"
                  />
                </div>
                <div className="">
                  <img
                    className="w-full h-[430px]"
                    src={imgSlider6}
                    alt="slider"
                  />
                </div>
                <div className="">
                  <img
                    className="w-full h-[430px]"
                    src={imgSlider7}
                    alt="slider"
                  />
                </div>
                <div className="">
                  <img
                    className="w-full h-[430px]"
                    src={imgSlider8}
                    alt="slider"
                  />
                </div>
                <div className="">
                  <img
                    className="w-full h-[430px]"
                    src={imgSlider9}
                    alt="slider"
                  />
                </div>
                <div className="">
                  <img
                    className="w-full h-[430px]"
                    src={imgSlider10}
                    alt="slider"
                  />
                </div>
                <div className="">
                  <img
                    className="w-full h-[430px]"
                    src={imgSlider11}
                    alt="slider"
                  />
                </div>
              </Slider>
            </div>
            <div className="w-[25%]">
              <div className="">
                <img
                  src={imgRight1}
                  alt="1087019_Rydo_Top_Right_Side_banner_Web_448_206"
                />
              </div>
              <div className="mt-1">
                {" "}
                <img
                  src={imgRight2}
                  alt="1274132_Building"
                />
              </div>
              <div className="flex gap-1  mt-1">
                <div className="">
                  <img
                    src={imgRight3}
                    alt="1308991_Gasstove"
                  />
                </div>
                <div className="">
                  <img
                    src={imgRight4}
                    alt="Under"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="w-full  mt-8">
            <img
              src={imgOffer}
              alt=""
            />
          </div>
        </Container>
      </div>
    </>
  );
};

export default Banner;
