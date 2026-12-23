import React from 'react'
import Logo from '../assets/Logo.svg'
import LoginBtn from '../Components/LoginBtn'
import GetStartedBtn from '../Components/GetStartedBtn'
import { Link } from 'react-router-dom'
import MasterITSkills from './MasterITSkills'
import Woman from '../assets/Woman.svg'
import SmallStrelka from '../assets/SmallStrelka.svg'
import PopularPrograms from '../Components/PopularPrograms'
import CodeTable from '../assets/CodeTable.svg'
import InteractiveCards from '../Components/InteractiveCards'
import Footer from '../Components/Footer'

const Landingpage = () => {
    return (
        <>
            <>
                <div className='sticky top-0 z-50 bg-white pt-[15px]'>
                    <div className="container mx-auto max-w-full w-[90%]">
                        <nav className='flex items-center justify-between'>
                            <ul>
                                <li>
                                    <img src={Logo} alt="" />
                                </li>
                            </ul>
                            <ul className='flex items-center gap-[32px]'>
                                <li>
                                    <a className='font-[600]' href="#PopularIT">
                                        Courses
                                    </a>
                                </li>
                                <li>
                                    <a className='font-[600]' href="#RealCode">
                                        How It Works
                                    </a>
                                </li>
                                <li>
                                    <a className='font-[600]' href="#HeaderPart">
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
                </div>
                <header id='HeaderPart' className="container mx-auto max-w-full w-[90%] mt-[85px]">
                    <div className='flex items-center justify-between'>
                        <MasterITSkills />
                        <img src={Woman} alt="" />
                    </div>
                </header>
            </>
            <main>
                <section id='PopularIT' className='bg-[#F7FAF5] py-[80px] border-1 border-[#D5DFCE] mt-[80px]'>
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
                <section id='RealCode' className='mt-[96px]'>
                    <div className="container mx-auto max-w-full w-[90%]">
                        <div className='flex items-center justify-between'>
                            <img src={CodeTable} alt="" />
                            <div className='w-[765px] flex items-start flex-col gap-[32px]'>
                                <ul className='flex items-start flex-col gap-[12px]'>
                                    <li className='font-[700] text-[#171E12] text-[36px]'>
                                        Built like a game. Engineered for real code.
                                    </li>
                                    <li className='text-[18px] text-[#3F4A36]'>
                                        Skip passive video lectures. Every CodeLeap lesson puts you inside an interactive coding
                                        challenge with instant feedback.
                                    </li>
                                </ul>
                                <InteractiveCards />
                            </div>
                        </div>
                        <div className='flex items-center justify-between bg-[#EEF4EB] p-[50px] border-2 border-[#D5DFCE] rounded-[24px] mt-[80px]'>
                            <ul className='w-[550px] flex items-start flex-col gap-[8px]'>
                                <li className='text-[#171E12] text-[36px] font-[700] leading-[1.1]'>
                                    Ready to write your first line of
                                    code today?
                                </li>
                                <li className='text-[#3F4A36]'>
                                    Jump into your personalized dashboard or try a live 3-minute Python
                                    challenge right now.
                                </li>
                            </ul>
                            <button className='w-[242px] text-white font-[700] bg-[#2B6C00] px-[22px] py-[10px] rounded-[50px] shadow-md shadow-black cursor-pointer hover:shadow-lg transition-all duration-300 active:scale-95'>
                                Open Student Dashboard
                            </button>
                        </div>
                    </div>
                </section>
            </main>
            <footer>
                <Footer />
            </footer>
        </>
    )
}

export default Landingpage