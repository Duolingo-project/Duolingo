import React from 'react'
import { Link } from 'react-router-dom'
import Masterimg from '../assets/MasterIT.svg'
import strelka from '../assets/Strelka.svg'
import right from '../assets/Right.svg'
import Gramota from '../assets/Gramota.svg'
import Fire from '../assets/Fire.svg'

const MasterITSkills = () => {
    return (
        <>
            <div className='w-[50%] flex items-start flex-col gap-[25px]'>
                <img src={Masterimg} alt="" />
                <p className='text-[52px] font-[700] text-[#171E12] leading-[1.1]'>
                    Master IT Skills, One
                    Lesson at a Time.
                </p>
                <p className='text-[18px] text-[#3F4A36]'>
                    Learn HTML, Python, React.js, SQL, and Git through bite-sized coding
                    challenges, real-time editor exercises, and daily XP streaks designed to make
                    technical mastery stick.
                </p>
                <div className='flex items-center gap-[15px]'>
                    <Link to="/signin" className='flex items-center justify-center gap-[10px] w-[180px] text-white font-[700] bg-[#2B6C00] p-[14px] rounded-[50px] shadow-md shadow-black cursor-pointer hover:shadow-lg transition-all duration-300 active:scale-95'>
                        Get Started
                        <img src={strelka} alt="" />
                    </Link>
                    <a href="#PopularIT" className='w-[200px] text-center text-[#171E12] font-[700] p-[14px] border-1 border-gray-600 rounded-[50px] shadow-md shadow-gray-500 cursor-pointer hover:bg-gray-600 hover:text-white transition-all duration-300 hover:border-gray-800 active:scale-95 hover:shadow-lg'>
                        Browse 10 Courses
                    </a>
                </div>
                <div className='w-full border-1 border-gray-300 mt-[20px]'></div>
                <div className='flex items-center gap-[25px]'>
                    <ul className='flex items-center gap-[8px]'>
                        <li>
                            <img src={right} alt="" />
                        </li>
                        <li className='text-[#3F4A36] text-[13px] font-[600]'>
                            100% Hands-on Code
                        </li>
                    </ul>
                     <ul className='flex items-center gap-[8px]'>
                        <li>
                            <img src={Gramota} alt="" />
                        </li>
                        <li className='text-[#3F4A36] text-[13px] font-[600]'>
                            5-Minute Daily Lessons  
                        </li>
                    </ul>
                     <ul className='flex items-center gap-[8px]'>
                        <li>
                            <img src={Fire} alt="" />
                        </li>
                        <li className='text-[#3F4A36] text-[13px] font-[600]'>
                            Verified Skill Badges
                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default MasterITSkills