import React from "react";
import { IoLocationOutline } from "react-icons/io5";
import { TbTruckDelivery } from "react-icons/tb";
import { GiCash } from "react-icons/gi";
import { MdReport } from "react-icons/md";
import { MdOutlineWifiTetheringErrorRounded } from "react-icons/md";
import { MdOutlineBrowserNotSupported } from "react-icons/md";
import imgLogo from "../assets/img/Logo.png";
import { Link } from "react-router";
import { TiMessages } from "react-icons/ti";

const RebiwSideRight = () => {
  return (
    <>
      <div className="w-90 bg-gray-200 ">
        <div className="flex justify-between items-center">
          <h3 className="text-gray-700 font-medium text-[14px] mt-2 px-2">
            Delivery Options{" "}
          </h3>
          <MdReport className="text-gray-700 mr-2" />
        </div>
        <div className="flex items-end border-b border-gray-400">
          <div className="flex items-center gap-2  py-2">
            <IoLocationOutline className="text-3xl " />
            <p className="w-48">Dhaka, Dhaka North, Banani Road No. 12 - 19</p>
          </div>
          <button className=" cursor-pointer text-blue-500 pr-1  mb-1 ">
            CHANGE
          </button>
        </div>

        <div className="border-b border-gray-400 pb-2">
          <div className="flex my-2 justify-between px-2">
            <div className="flex items-center ">
              <TbTruckDelivery className="text-3xl" />

              <div className="">
                <h3 className="text-black text-[16px] mt-2 px-2 font-[400]">
                  Standard Delivery
                </h3>
                <h3 className="text-gray-700 font-medium text-[14px] mt-2 px-2">
                  Guaranteed by 23-30 Nov
                </h3>
              </div>
            </div>
            <h2 className="font-medium">$10</h2>
          </div>
          <div className="flex items-center px-2">
            <GiCash className="text-2xl" />
            <h3 className="text-black text-[16px] mt-2 px-2 font-[400]">
              Cash on Delivery Available
            </h3>
          </div>
        </div>
        <div className="border-b border-gray-400 pb-2">
          <div className="flex justify-between items-center">
            <h3 className="text-gray-700 font-medium text-[14px] mt-2 px-4">
              Return & Warranty{" "}
            </h3>
            <MdReport className="text-gray-700 mr-2" />
          </div>
          <div className="flex items-center pt-2 px-3">
            <MdOutlineWifiTetheringErrorRounded className=" rotate-260 text-xl  relative text-gray-600" />
            <span className=" absolute text-[12px] ml-2 font-bold">14</span>
            <h3 className="text-black text-[16px]  px-2 font-[400]">
              14 days easy return
            </h3>
          </div>
          <div className="px-3 mt-2 flex items-center">
            <MdOutlineBrowserNotSupported className=" rotate-260 text-xl  relative text-gray-800" />
            <h3 className="text-black text-[16px] px-2 font-[400]">
              Warranty not available
            </h3>
          </div>
        </div>
        <div className="border-b border-gray-400 pb-2">
          <div className="mt-2 ml-2 flex gap-2">
            <img
              className="w-30"
              src="https://static.dnschecker.org/content/DNSChecker%20QR%20code%20for%20QR%20code%20scanner.png"
              alt=""
            />

            <div className=" bg-white p-1">
              <img
                className="w-20 bg-white border border-gray-200 rounded-[5px]"
                src={imgLogo}
                alt=""
              />
              <h3 className="text-[14px] font-medium text-gray-500">
                Download app to enjoy exclusive discounts!
              </h3>
            </div>
          </div>
          <div className="flex items-end justify-between">
            <div className="mt-2 ml-2">
              <p className="text-[14px] font-medium text-gray-600"> Sold by</p>
              <h3 className="text-xl">Linda Fashion (TAN)</h3>
            </div>
            <div className="">
              <Link className="text-[16px] text-blue-700 flex items-center gap-1">
                <TiMessages /> Chat Now
              </Link>
            </div>
          </div>
        </div>
        <div className=" flex ">
          <div className=" pt-2 pl-1 border-b  border-gray-400 pb-3 ">
            <h3 className="text-gray-500 text-[13px] font-medium">Positive Seller Ratings</h3>
            <h4 className=" text-2xl font-bold mt-5 text-center">84%</h4>
          </div>
          <div className=" border-b border-l border-r border-gray-400 px-2 pt-2 pb-3 ">
              <h3 className="text-gray-500 text-[13px] font-medium"> Ship on Time</h3>
            <h4 className=" text-2xl font-bold mt-5 text-center">100%</h4>
            </div>
          <div className=" pt-2 pl-1 pb-3 border-b  border-gray-400 ">
            <h3 className="text-gray-500 text-[13px] font-medium">  Chat Response Rate </h3>
            <h4 className="text-gray-500 text-[12px] mt-7">Not enough data</h4>
          </div>
        </div>
        <div className=" text-center">
          <button className="font-medium underline text-blue-500 mt-6 cursor-pointer">GO TO STORE</button>
        </div>
      </div>
    </>
  );
};

export default RebiwSideRight;
