import React,{useState} from 'react'
import { Link } from 'react-router'
import { FiEye } from 'react-icons/fi'
import { FiEyeOff } from 'react-icons/fi'

const SignUp = () => {
    let [show, setShow] = useState(true)

    function heandeleShow(){
        setShow(!show)
    }
  return (
    <>
     <div className="flex justify-center items-center h-[100vh] text-center ">
        <form
          action=""
          className=" w-200 bg-gray-200 shadow-[0_0_5px] shadow-gray-500 rounded-2xl py-4 px-6"
        >
          <div className="flex items-center justify-center">
            <img className="w-14" src="public/Login-Logo/Logo.png" alt="" />
            <h2 className="text-4xl my-2 font-bold ml-[-10px] mt-[-6px] text-green-600">
              {" "}
              BuyNexa
            </h2>
          </div>
          <p className="text-[16px] font-medium text-gray-700">
            Welcome back! Plece help me with your informetion
          </p>
          <div className="flex gap-3 w-full mt-6">
            <div className="text-left w-full">
              <label htmlFor="" className=" text-gray-800 text-[17px] font-medium">
                First name
              </label>{" "}
              <br />
              <input
                className=" my-1 border-[1px] border-gray-500 py-2 pl-2 text-[18px] rounded-[10px]  font-medium w-[100%] outline-none focus:border-[1px] focus:border-green-600"
                type="text"
                placeholder="Enter your name..."
              />
            </div>{" "}
            <div className="text-left w-full">
              <label htmlFor="" className="text-gray-800 text-[17px] font-medium">
                Last name
              </label>{" "}
              <br />
              <input
                className="my-1 border-[1px] rounded-[10px] border-gray-500 py-2 pl-2 text-[18px] font-medium w-[100%] outline-none focus:border-[1px] focus:border-green-600"
                type="text"
                placeholder="Enter your name..."
              />
            </div>
          </div>
          <div className="flex  gap-3">
            <div className="text-left w-full">
            <label htmlFor="" className="text-[17px] font-medium text-gray-800">
                Email or phone
              </label>{" "}
              <br />
              <input
                className=" my-1 border-[1px] border-gray-500 py-2 pl-2 text-[18px] rounded-[10px]  font-medium w-[100%] outline-none focus:border-[1px] focus:border-green-600"
                type="text"
                placeholder="Enter your email or phone..."
              />
          </div>
          <div className="text-left w-full relative">
            <label htmlFor="" className="text-[17px] font-medium text-gray-800">
                Password
              </label>{" "}
              <br />
              <input
                className=" my-1 border-[1px] border-gray-500 py-2 pl-2 text-[18px] rounded-[10px]  font-medium w-[100%] outline-none focus:border-[1px] focus:border-green-600"
                type={show? 'password': 'text'}
                placeholder="password..."
              />
           {
            show? <FiEye onClick={heandeleShow} className=' absolute top-[45px] right-[10px] text-[20px]'/>: <FiEyeOff  onClick={heandeleShow} className=' absolute top-[45px] right-[10px] text-[20px]'/>
           }
            
          </div>
          </div>
           <div className="text-left w-full">
            <label htmlFor="" className="text-[17px] font-medium text-gray-800">
                Locetion
              </label>{" "}
              <br />
              <input
                className=" my-1 border-[1px] border-gray-500 py-2 pl-2 text-[18px] rounded-[10px]  font-medium w-[100%] outline-none focus:border-[1px] focus:border-green-600"
                type="text"
                placeholder="Enter your Address..."
              />

          </div>
          <Link to={`/BuyNexa-E-comarce-Website`} className="mt-5">
            <button className="text-[20px] font-bold cursor-pointer my-2 px-18 py-2 rounded-[5px] bg-green-700 text-white hover:bg-cyan-600 duration-500">Sign up</button>
          </Link>
          <div className="my-3">
            <h4 className="text-[18px] font-medium text-gray-700">If any other account? <Link to={`/signin`} className="text-purple-700 font-bold text-[20px] underline">Sign In</Link></h4>
          </div>


        </form>
      </div>
    
    </>
  )
}

export default SignUp