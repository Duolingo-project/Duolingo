import React from 'react'
import { Link } from "react-router-dom";

const GetStartedBtn = () => {
  return (
    <Link
      to="/signin"
      className='inline-block w-[130px] text-center text-white font-[700] bg-[#2B6C00] p-[7px] rounded-[50px] shadow-md shadow-black cursor-pointer hover:shadow-lg transition-all duration-300 active:scale-95'
    >
      Get Started
    </Link>
  )
}

export default GetStartedBtn
