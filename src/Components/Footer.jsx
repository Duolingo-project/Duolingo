<<<<<<< HEAD
import React from 'react'
import Logo from '../assets/Logo.svg'

const Footer = () => {
    return (
        <>
            <div className='border-3 border-[#D5DFCE] bg-[#F7FAF5] mt-[80px]'>
                <div className="container mx-auto max-w-full w-[90%]">
                    <div className='flex items-start justify-start py-[45px] gap-[140px]'>
                        <div className='w-[312px] flex items-start flex-col gap-[12px]'>
                            <img src={Logo} alt="" />
                            <p className='text-[#3F4A36] text-[16px] font-[600]'>
                                Gamified IT & programming education for modern
                                developers.
                            </p>
                        </div>
                        <ul className='flex items-start flex-col gap-[8px]'>
                            <li className='text-[#171E12] text-[16px] font-[700]'>
                                Frontend & Design
                            </li>
                            <li className='text-[#3F4A36] text-[16px] font-[600]'>
                                <a href="#">
                                    HTML & CSS
                                </a>
                            </li>
                            <li className='text-[#3F4A36] text-[16px] font-[600]'>
                                <a href="#">
                                    JavaScript & TypeScript
                                </a>
                            </li>
                            <li className='text-[#3F4A36] text-[16px] font-[600]'>
                                <a href="#">
                                    React.js
                                </a>
                            </li>
                            <li className='text-[#3F4A36] text-[16px] font-[600]'>
                                <a href="#">
                                    UI/UX Design
                                </a>
                            </li>
                        </ul>
                        <ul className='flex items-start flex-col gap-[8px]'>
                            <li className='text-[#171E12] text-[16px] font-[700]'>
                                Backend & Data
                            </li>
                            <li className='text-[#3F4A36] text-[16px] font-[600]'>
                                <a href="#">
                                    Python
                                </a>
                            </li>
                            <li className='text-[#3F4A36] text-[16px] font-[600]'>
                                <a href="#">
                                    Node.js
                                </a>
                            </li>
                            <li className='text-[#3F4A36] text-[16px] font-[600]'>
                                <a href="#">
                                    SQL Databases
                                </a>
                            </li>
                            <li className='text-[#3F4A36] text-[16px] font-[600]'>
                                <a href="#">
                                    Git & GitHub
                                </a>
                            </li>
                        </ul>
                        <ul className='flex items-start flex-col gap-[8px]'>
                            <li className='text-[#171E12] text-[16px] font-[700]'>
                                Platform
                            </li>
                            <li className='text-[#3F4A36] text-[16px] font-[600]'>
                                <a href="#">
                                    Student Dashboard
                                </a>
                            </li>
                            <li className='text-[#3F4A36] text-[16px] font-[600]'>
                                <a href="#">
                                    Student Dashboard
                                </a>
                            </li>
                            <li className='text-[#3F4A36] text-[16px] font-[600]'>
                                <a href="#">
                                    Learner Profile
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className='bg-[#F7FAF5]'>
                <div className="container mx-auto max-w-full w-[90%]">
                    <div className='flex items-center justify-between pt-[25px] pb-[60px]'>
                        <p className='text-[#3F4A36] font-[600]'>
                            © 2026 CodeLeap Inc. Built exclusively for IT & programming mastery.
                        </p>
                        <ul className='flex items-center gap-[25px]'>
                            <li className='text-[#3F4A36] font-[600]'>
                                Privacy
                            </li>
                            <li className='text-[#3F4A36] font-[600]'>
                                Terms
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer
=======
import React from "react";

export default function Footer() {
  return (
    <footer className="w-full py-6 text-center text-xs text-slate-400">
      © 2026 CodeLeap Inc.
    </footer>
  );
}
>>>>>>> 6aa4a0782c93b7089cd78f13cf1aa800ffd7b885
