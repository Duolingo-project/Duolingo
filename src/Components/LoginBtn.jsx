import React from 'react'
import { Link } from "react-router-dom";

const LoginBtn = () => {
  return (
    <div>
      
        <button className='w-[88px] font-[700] p-[7px] border-1 border-gray-600 rounded-[50px] shadow-md shadow-gray-500 cursor-pointer hover:bg-gray-600 hover:text-white transition-all duration-300 hover:border-gray-800 active:scale-95 hover:shadow-lg'><Link to="/signin">Log in</Link></button>
    </div>
  )
}

export default LoginBtn