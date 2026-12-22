import React from 'react'
import Logo from '../assets/Logo.svg'
import LoginBtn from '../Components/LoginBtn'
import GetStartedBtn from '../Components/GetStartedBtn'
import { Link } from 'react-router-dom'
import MasterITSkills from './MasterITSkills'
import Woman from '../assets/Woman.svg'

const Landingpage = () => {
    return (
        <div>
            <header className='mt-[15px]'>
                <div className="container mx-auto max-w-full w-[85%]">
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
                <div className="container mx-auto max-w-full w-[85%] mt-[85px]">
                    <div className='flex items-center justify-between'>
                        <MasterITSkills />
                        <img src={Woman} alt="" />
                    </div>
                </div>
            </header>
        </div>
    )
}

export default Landingpage