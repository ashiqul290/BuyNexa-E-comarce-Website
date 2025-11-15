import React, { useState } from "react";
import Container from "./Container";
import { LuArrowUpDown } from "react-icons/lu";
import { FaFilter } from "react-icons/fa";
import { MdVerifiedUser } from "react-icons/md";
import imgQuick2 from "../assets/img_OnSale/Sfc00003ba2cb4958bf88105d1084d661X.jpg_200x200q80.jpg_.webp";
import { AiFillLike } from "react-icons/ai";
import { GiShop } from "react-icons/gi";

const ReviwPageReting = () => {
  let [showbar, setShowBar] = useState(false);
  let [showbar2, setShowBar2] = useState(false);
  
  let [showStar, setShowStar] = useState("All");
  let [showStor, setShowSt0r] = useState("Relevance");


   let heandleChangeStor =()=>{
    setShowSt0r('Relevance')
   }
   let heandleChangeStor2 =()=>{
    setShowSt0r('Recent')
   }
   let heandleChangeStor3 =()=>{
    setShowSt0r('Rating: High to Low')
   }
   let heandleChangeStor4 =()=>{
    setShowSt0r('Rating: Low to High ')
   }
   let heandleChange =()=>{
    setShowStar('All')
   }
   let heandleChange5 =()=>{
    setShowStar('5')
   }
   let heandleChange4=()=>{
    setShowStar('4')
   }
   let heandleChange3 =()=>{
    setShowStar('3')
   }
   let heandleChange2 =()=>{
    setShowStar('2')
   }
   let heandleChange1 =()=>{
    setShowStar('1')
   }
  return (
    <>
      <Container>
        <div className="max-w-[800px]  bg-gray-100 px-6 py-8 border border-gray-200 rounded-md mt-4">
          <h2 className="text-xl font-bold text-gray-900">
            Title: SunProtect Sunscreen SPF Lorem ipsum dolor sit amet,
            consectetur adipisicing elit. Harum, incidunt.
          </h2>
          <div className="">
            <div className="text-center">
              <h3 className="text-slate-900 font-bold text-6xl">4.0/5</h3>
              <div className="flex justify-center space-x-2 mt-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 fill-[#ffc107]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 fill-[#ffc107]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 fill-[#ffc107]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 fill-[#ffc107]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  className="w-4 h-4 fill-[#CED5D8]"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
              </div>
              <p className="text-base text-slate-600 font-medium mt-3">
                1,153 ratings
              </p>
            </div>
            <div className="space-y-2 mt-6">
              <div className="flex items-center">
                <div className="w-12 shrink-0 flex items-center justify-between">
                  <p className="text-base text-slate-600 font-semibold">5.0</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 fill-slate-600 shrink-0"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                      data-original="#ffc107"
                    />
                  </svg>
                </div>
                <div className="bg-slate-300 rounded w-full h-[14px] ml-3">
                  <div className="w-2/3 h-full rounded bg-[#ffc107]" />
                </div>
                <div className="shrink-0 w-12">
                  <p className="text-base text-slate-600 font-semibold ml-3">
                    66%
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-12 shrink-0 flex items-center justify-between">
                  <p className="text-base text-slate-600 font-semibold">4.0</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 fill-slate-600 shrink-0"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                      data-original="#ffc107"
                    />
                  </svg>
                </div>
                <div className="bg-gray-300 rounded w-full h-[14px] ml-3">
                  <div className="w-1/3 h-full rounded bg-[#ffc107]" />
                </div>
                <div className="shrink-0 w-12">
                  <p className="text-base text-slate-600 font-semibold ml-3">
                    33%
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-12 shrink-0 flex items-center justify-between">
                  <p className="text-base text-slate-600 font-semibold">3.0</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 fill-slate-600 shrink-0"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                      data-original="#ffc107"
                    />
                  </svg>
                </div>
                <div className="bg-gray-300 rounded w-full h-[14px] ml-3">
                  <div className="w-1/6 h-full rounded bg-[#ffc107]" />
                </div>
                <div className="shrink-0 w-12">
                  <p className="text-base text-slate-600 font-semibold ml-3">
                    16%
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-12 shrink-0 flex items-center justify-between">
                  <p className="text-base text-slate-600 font-semibold">2.0</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 fill-slate-600 shrink-0"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                      data-original="#ffc107"
                    />
                  </svg>
                </div>
                <div className="bg-gray-300 rounded w-full h-[14px] ml-3">
                  <div className="w-1/12 h-full rounded bg-[#ffc107]" />
                </div>
                <div className="shrink-0 w-12">
                  <p className="text-base text-slate-600 font-semibold ml-3">
                    8%
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-12 shrink-0 flex items-center justify-between">
                  <p className="text-base text-slate-600 font-semibold">1.0</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 fill-slate-600 shrink-0"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                      data-original="#ffc107"
                    />
                  </svg>
                </div>
                <div className="bg-gray-300 rounded w-full h-[14px] ml-3">
                  <div className="w-[6%] h-full rounded bg-[#ffc107]" />
                </div>
                <div className="shrink-0 w-12">
                  <p className="text-base text-slate-600 font-semibold ml-3">
                    6%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-[1100px] bg-gray-100 pb-5 border border-gray-200">
          <div className="max-w-[1100px] bg-gray-100 px-6  border-b border-gray-200 flex justify-between">
            <h3 className="py-4">Product Reviews</h3>
            <div className="flex gap-4">
              <button
                onMouseEnter={() => setShowBar(true)}
                onMouseLeave={() => setShowBar(false)}
                className="flex relative gap-2 border-l border-r px-3 border-gray-300 py-4 "
              >
                {" "}
                <LuArrowUpDown className="text-xl text-gray-600" />{" "}
                <span className="text-gray-600 font-bold">Sort</span> :
               { showStor}
                {showbar ? (
                  <div className="bg-white border-gray-300 absolute top-14 left-0 border w-43 h-40">
                    <button onClick={heandleChangeStor} className="text-[15px] pl-4 text-gray-800 hover:bg-gray-200 w-full text-left my-1 py-1">
                      Relevance
                    </button>
                    <button onClick={heandleChangeStor2} className="text-[15px] pl-4 text-gray-800 hover:bg-gray-200 w-full text-left my-1 py-1">
                      Recent
                    </button>
                    <button onClick={heandleChangeStor3} className="text-[15px] pl-4 text-gray-800 hover:bg-gray-200 w-full text-left my-1 py-1">
                      Rating: High to Low
                    </button>
                    <button onClick={heandleChangeStor4} className="text-[15px] pl-4 text-gray-800 hover:bg-gray-200 w-full text-left my-1 py-1">
                      Rating: Low to High
                    </button>
                  </div>
                ) : (
                  ""
                )}
              </button>
              <button
                onMouseEnter={() => setShowBar2(true)}
                onMouseLeave={() => setShowBar2(false)}
                className="flex  relative gap-2 py-4"
              >
                {" "}
                <FaFilter className="text-xl text-gray-600" />{" "}
                <span className="text-gray-600 font-bold">Filter</span> : {showStar} Star
                {showbar2 ? (
                  <div  className=" bg-white border-gray-300  absolute top-14 left-[-16px] border w-43 h-60">
                    <button onClick={heandleChange}  className="text-[15px] pl-4 text-gray-800 hover:bg-gray-200 w-full text-left my-1 py-1">
                      {" "}
                      All stars
                    </button>
                    <button onClick={heandleChange5} className="text-[15px] pl-4 text-gray-800 hover:bg-gray-200 w-full text-left my-1 py-1">
                      5 star
                    </button>
                    <button onClick={heandleChange4} className="text-[15px] pl-4 text-gray-800 hover:bg-gray-200 w-full text-left my-1 py-1">
                      4 star
                    </button>
                    <button  onClick={heandleChange3}className="text-[15px] pl-4 text-gray-800 hover:bg-gray-200 w-full text-left my-1 py-1">
                      3 star
                    </button>
                    <button onClick={heandleChange2} className="text-[15px] pl-4 text-gray-800 hover:bg-gray-200 w-full text-left my-1 py-1">
                      2 star
                    </button>
                    <button onClick={heandleChange1} className="text-[15px] pl-4 text-gray-800 hover:bg-gray-200 w-full text-left my-1 py-1">
                      1 star
                    </button>
                  </div>
                ) : (
                  ""
                )}
              </button>
            </div>
          </div>

          <div className=" py-5 border-b border-gray-400">
            <div className="ml-3 pt-4 ">
              <div className="flex items-center space-x-1 mt-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#ffc107]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#ffc107]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#ffc107]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#CED5D8]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#CED5D8]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
              </div>
              <div className=" flex gap-1 mt-2">
                <h4 className="text-slate-900 text-sm font-semibold">
                  Mark Adair
                </h4>
                <div className="flex items-center gap-1 text-emerald-600 font-medium text-[14px]">
                  <MdVerifiedUser />
                  <h3>Verified Purchase</h3>
                </div>
              </div>
              <p className=" w-300 text-slate-700 font-medium mt-3 leading-relaxed">
                The service was amazing. I never had to wait that long for my
                food. The staff was friendly and attentive, and the delivery was
                impressively prompt.
              </p>
              <img className="w-30" src={imgQuick2} alt="" />
              <p className="text-gray-500 font-medium">Color Family : white</p>

              <button className="flex cursor-pointer my-2 items-center gap-1 font-medium">
                <AiFillLike className="text-xl" /> <span>1</span>
              </button>

              <div className=" border border-gray-300 py-3 rounded-2xl mx-10 pl-8">
                <div className="flex items-center gap-1 text-red-700">
                  <GiShop />
                  <h2 className="text-red-700 text-[15px] ">
                    Seller Response - 5 months ago
                  </h2>
                </div>
                <p className="text-[18px] font-medium">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Iusto, ipsa.
                </p>

                <button className="flex cursor-pointer my-2 items-center gap-1 font-medium">
                  <AiFillLike className="text-xl" /> <span>0</span>
                </button>
              </div>
            </div>
          </div>
          <div className=" py-5 border-b border-gray-400">
            <div className="ml-3 pt-4 ">
              <div className="flex items-center space-x-1 mt-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#ffc107]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#ffc107]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#ffc107]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#CED5D8]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#CED5D8]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
              </div>
              <div className=" flex gap-1 mt-2">
                <h4 className="text-slate-900 text-sm font-semibold">
                  Mark Adair
                </h4>
                <div className="flex items-center gap-1 text-emerald-600 font-medium text-[14px]">
                  <MdVerifiedUser />
                  <h3>Verified Purchase</h3>
                </div>
              </div>
              <p className=" w-300 text-slate-700 font-medium mt-3 leading-relaxed">
                The service was amazing. I never had to wait that long for my
                food. The staff was friendly and attentive, and the delivery was
                impressively prompt.
              </p>
              <img className="w-30" src={imgQuick2} alt="" />
              <p className="text-gray-500 font-medium">Color Family : white</p>

              <button className="flex cursor-pointer my-2 items-center gap-1 font-medium">
                <AiFillLike className="text-xl" /> <span>1</span>
              </button>

              <div className=" border border-gray-300 py-3 rounded-2xl mx-10 pl-8">
                <div className="flex items-center gap-1 text-red-700">
                  <GiShop />
                  <h2 className="text-red-700 text-[15px] ">
                    Seller Response - 5 months ago
                  </h2>
                </div>
                <p className="text-[18px] font-medium">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Iusto, ipsa.
                </p>

                <button className="flex cursor-pointer my-2 items-center gap-1 font-medium">
                  <AiFillLike className="text-xl" /> <span>0</span>
                </button>
              </div>
            </div>
          </div>
          <div className=" py-5 border-b border-gray-400">
            <div className="ml-3 pt-4 ">
              <div className="flex items-center space-x-1 mt-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#ffc107]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#ffc107]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#ffc107]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#CED5D8]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#CED5D8]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
              </div>
              <div className=" flex gap-1 mt-2">
                <h4 className="text-slate-900 text-sm font-semibold">
                  Mark Adair
                </h4>
                <div className="flex items-center gap-1 text-emerald-600 font-medium text-[14px]">
                  <MdVerifiedUser />
                  <h3>Verified Purchase</h3>
                </div>
              </div>
              <p className=" w-300 text-slate-700 font-medium mt-3 leading-relaxed">
                The service was amazing. I never had to wait that long for my
                food. The staff was friendly and attentive, and the delivery was
                impressively prompt.
              </p>
              <img className="w-30" src={imgQuick2} alt="" />
              <p className="text-gray-500 font-medium">Color Family : white</p>

              <button className="flex cursor-pointer my-2 items-center gap-1 font-medium">
                <AiFillLike className="text-xl" /> <span>1</span>
              </button>

              <div className=" border border-gray-300 py-3 rounded-2xl mx-10 pl-8">
                <div className="flex items-center gap-1 text-red-700">
                  <GiShop />
                  <h2 className="text-red-700 text-[15px] ">
                    Seller Response - 5 months ago
                  </h2>
                </div>
                <p className="text-[18px] font-medium">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Iusto, ipsa.
                </p>

                <button className="flex cursor-pointer my-2 items-center gap-1 font-medium">
                  <AiFillLike className="text-xl" /> <span>0</span>
                </button>
              </div>
            </div>
          </div>
          <div className=" py-5 border-b border-gray-400">
            <div className="ml-3 pt-4 ">
              <div className="flex items-center space-x-1 mt-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#ffc107]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#ffc107]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#ffc107]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#CED5D8]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 fill-[#CED5D8]"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                    data-original="#ffc107"
                  />
                </svg>
              </div>
              <div className=" flex gap-1 mt-2">
                <h4 className="text-slate-900 text-sm font-semibold">
                  Mark Adair
                </h4>
                <div className="flex items-center gap-1 text-emerald-600 font-medium text-[14px]">
                  <MdVerifiedUser />
                  <h3>Verified Purchase</h3>
                </div>
              </div>
              <p className=" w-300 text-slate-700 font-medium mt-3 leading-relaxed">
                The service was amazing. I never had to wait that long for my
                food. The staff was friendly and attentive, and the delivery was
                impressively prompt.
              </p>
              <img className="w-30" src={imgQuick2} alt="" />
              <p className="text-gray-500 font-medium">Color Family : white</p>

              <button className="flex cursor-pointer my-2 items-center gap-1 font-medium">
                <AiFillLike className="text-xl" /> <span>1</span>
              </button>

              <div className=" border border-gray-300 py-3 rounded-2xl mx-10 pl-8">
                <div className="flex items-center gap-1 text-red-700">
                  <GiShop />
                  <h2 className="text-red-700 text-[15px] ">
                    Seller Response - 5 months ago
                  </h2>
                </div>
                <p className="text-[18px] font-medium">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Iusto, ipsa.
                </p>

                <button className="flex cursor-pointer my-2 items-center gap-1 font-medium">
                  <AiFillLike className="text-xl" /> <span>0</span>
                </button>
              </div>
            </div>
          </div>

          <div className="">
            <ul className="flex space-x-5 justify-center mt-8">
              <li className="flex items-center justify-center shrink-0 bg-gray-200 w-9 h-9 rounded-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 fill-gray-400"
                  viewBox="0 0 55.753 55.753"
                >
                  <path
                    d="M12.745 23.915c.283-.282.59-.52.913-.727L35.266 1.581a5.4 5.4 0 0 1 7.637 7.638L24.294 27.828l18.705 18.706a5.4 5.4 0 0 1-7.636 7.637L13.658 32.464a5.367 5.367 0 0 1-.913-.727 5.367 5.367 0 0 1-1.572-3.911 5.369 5.369 0 0 1 1.572-3.911z"
                    data-original="#000000"
                  />
                </svg>
              </li>
              <li className="flex items-center justify-center shrink-0 cursor-pointer text-base font-medium text-slate-900 px-[13px] h-9 rounded-md bg-blue-100">
                1
              </li>
              <li className="flex items-center justify-center shrink-0 cursor-pointer text-base font-medium text-slate-900 px-[13px] h-9 rounded-md">
                2
              </li>
              <li className="flex items-center justify-center shrink-0 cursor-pointer text-base font-medium text-slate-900 px-[13px] h-9 rounded-md">
                3
              </li>
              <li className="flex items-center justify-center shrink-0 cursor-pointer text-base font-medium text-slate-900 px-[13px] h-9 rounded-md">
                4
              </li>
              <li className="flex items-center justify-center shrink-0 cursor-pointer text-base font-medium text-slate-900 px-[13px] h-9 rounded-md">
                5
              </li>
              <li className="flex items-center justify-center shrink-0 cursor-pointer text-base font-medium text-slate-900 px-[13px] h-9 rounded-md">
                ...
              </li>
              <li className="flex items-center justify-center shrink-0 cursor-pointer text-base font-medium text-slate-900 px-[13px] h-9 rounded-md">
                30
              </li>
              <li className="flex items-center justify-center shrink-0 cursor-pointer bg-gray-200 w-9 h-9 rounded-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 fill-gray-500 rotate-180"
                  viewBox="0 0 55.753 55.753"
                >
                  <path
                    d="M12.745 23.915c.283-.282.59-.52.913-.727L35.266 1.581a5.4 5.4 0 0 1 7.637 7.638L24.294 27.828l18.705 18.706a5.4 5.4 0 0 1-7.636 7.637L13.658 32.464a5.367 5.367 0 0 1-.913-.727 5.367 5.367 0 0 1-1.572-3.911 5.369 5.369 0 0 1 1.572-3.911z"
                    data-original="#000000"
                  />
                </svg>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </>
  );
};

export default ReviwPageReting;
