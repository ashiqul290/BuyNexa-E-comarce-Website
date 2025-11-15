import React from "react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router";

const CardForYou = ({ info }) => {
  return (
    <>
      <Link to={'/reviwProductDress'}>
        <div className="w-[220px] cursor-pointer hover:shadow-[0_0_2px] hover:shadow-black duration-300 bg-white">
          <div className=" h-[220px]">
            <img className="" src={info.img} alt="Prodect" />
          </div>
          <div className="px-2 mb-1">
            <div className="w-full h-13 overflow-hidden font-medium text-[16px]">
              <h3>{info.title}</h3>
            </div>
            <h3 className="font-bold text-[25px] text-amber-700 ">
              {info.price}
            </h3>
            <div className="text-[15px] flex">
              <div className={` flex items-center text-gray-700 ${info.del}`}>
                {" "}
                <span className={`flex ${info.star4}`}>
                  <FaStar /> <FaStar /> <FaStar /> <FaStar />
                </span>{" "}
                <FaStar />{" "}
              </div>{" "}
              <span className="font-bold ml-2 text-gray-700">{info.ret}</span>
            </div>
          </div>
        </div>
      </Link>
    </>
  );
};

export default CardForYou;
