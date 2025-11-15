import React from "react";
import { Link } from "react-router";
import Container from "./Container";
import imgLogo from "../assets/img/Logo.png";
import { FaSearch } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { FaBarsStaggered } from "react-icons/fa6";
import { BsCart4 } from "react-icons/bs";


const Navbar = () => {
  return (
    <>
      <header className=" border-b border-gray-500/50 fixed top-0 left-0 w-full bg-white z-[999]">
        <Container>
          <nav className=" flex items-center justify-between px-5">
            <Link
              to={`/BuyNexa-E-comarce-Website`}
              className="font-bold text-3xl flex items-center"
            >
              <img className="w-[80px]" src={imgLogo} alt="" />{" "}
              <span className="ml-[-15px] mt-[-6px] text-emerald-600">
                BuyNexa
              </span>
            </Link>
            <div className="flex">
              <input
                className="border bg-white border-gray-400 py-2 px-2 w-[24rem] focus:border focus:border-green-700 focus:shadow-[0_0_2px] focus:shadow-green-700 outline-none rounded-l-[5px] text-[18px] "
                type="text"
                placeholder="Search...."
              />
              <button className="border border-green-600 focus:border focus:border-green-700 focus:shadow-[0_0_2px] focus:shadow-green-700 outline-none px-4 rounded-r-[5px] bg-green-600 hover:bg-green-700/90 focus:bg-white  text-white focus:text-green-800 duration-300">
                <FaSearch className="text-[18px] " />
              </button>
            </div>
            <div className="flex items-center gap-10">
              <div className=" flex gap-5 text-[30px] text-gray-700">
                <Link to={`/carthistry`} className=" cursor-pointer relative">
                  <BsCart4 />
                  <span className=" absolute top-[-5px] left-5 text-[14px] bg-green-600 font-bold text-white px-[6px] rounded-full">0</span>
                </Link>
                <Link to={`/signup`} className=" cursor-pointer">
                  {" "}
                  {/* <FaUser /> */}
                  <h2 className="text-[17px] font-medium">Signin/Signup</h2>
                </Link>
              </div>

              <div>
                <button className="hidden cursor-pointer">
                  {" "}
                  <FaBarsStaggered className="text-[30px] text-gray-900" />
                </button>
              </div>
            </div>
          </nav>
        </Container>
      </header>
    </>
  );
};

export default Navbar;
