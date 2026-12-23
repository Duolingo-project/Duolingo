import React from 'react'
import Logo from '../assets/Logo.svg'
import LoginBtn from '../Components/LoginBtn'
import GetStartedBtn from '../Components/GetStartedBtn'
import { Link } from 'react-router-dom'
import MasterITSkills from './MasterITSkills'
import Woman from '../assets/Woman.svg'
import SmallStrelka from '../assets/SmallStrelka.svg'
import PopularPrograms from '../Components/PopularPrograms'

const Landingpage = () => {
    return (
        <>
            <header className='mt-[15px]'>
                <div className="container mx-auto max-w-full w-[90%]">
                    <nav className='flex items-center justify-between'>
                        <ul>
                            <li>
                                <img src={Logo} alt="" />
                            </li>
                        </ul>
                        <ul className='flex items-center gap-[32px]'>
                            <li>
                                <a className='font-[600]' href="#">
                                    Courses
                                </a>
                            </li>
                            <li>
                                <a className='font-[600]' href="#">
                                    How It Works
                                </a>
                            </li>
                            <li>
                                <a className='font-[600]' href="#">
                                    Career Tracks
                                </a>
                            </li>
                        </ul>
                        <div className='flex items-center gap-[12px]'>
                            <LoginBtn />
                            <Link to="/Login">
                                <GetStartedBtn />
                            </Link>
                        </div>
                    </nav>
                </div>
                <div className='w-full border-1 border-gray-300 mt-[20px]'></div>
                <div className="container mx-auto max-w-full w-[90%] mt-[85px]">
                    <div className='flex items-center justify-between'>
                        <MasterITSkills />
                        <img src={Woman} alt="" />
                    </div>
                </div>
            </header>
            <main>
                <section className='bg-[#F7FAF5] py-[80px] border-1 border-[#D5DFCE] mt-[80px]'>
                    <div className="container mx-auto max-w-full w-[90%]">
                        <div className='flex items-start flex-col gap-[40px]'>
                            <div className='flex items-end justify-between w-full'>
                                <ul className='flex items-start flex-col gap-[8px] w-[625px]'>
                                    <li className='text-[#171E12] text-[36px] font-[700]'>
                                        Popular IT & Programming Courses
                                    </li>
                                    <li className='text-[18px] text-[#3F4A36'>
                                        Build real-world engineering skills across 10 structured tracks—from frontend
                                        markup to backend APIs and database queries.
                                    </li>
                                </ul>
                                <button className='flex items-center gap-[8px] text-[#2B6C00] font-[700]'>
                                    View Full Curriculum
                                    <img src={SmallStrelka} alt="" />
                                </button>
                            </div>
                            <PopularPrograms />
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}

export default Landingpage