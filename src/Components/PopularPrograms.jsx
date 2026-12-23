import React from 'react'
import Html from '../assets/HTML.svg'
import Css from '../assets/CSS.svg'
import JavaScript from '../assets/JavaScript.svg'
import ReactRasm from '../assets/REACT-JS.svg'
import Python from '../assets/PYTHON.svg'
import TypeScript from '../assets/TypeScript.svg'
import Nodejs from '../assets/Node-js.svg'
import Github from '../assets/Github.svg'
import SQL from '../assets/SQL.svg'
import UIdesign from '../assets/UIdesign.svg'

const PopularPrograms = () => {
    return (
        <>
            <div className='flex items-center flex-wrap justify-between gap-[20px]'>
                {/* Card-1 */}
                <div className='w-[252px] bg-white rounded-[16px] border-1 border-gray-600 shadow-md shadow-gray-600 p-[20px] flex items-start flex-col gap-[15px] transition-all duration-300 ease-in-out hover:-translate-y-2 cursor-pointer active:scale-95'>
                    <div className='flex items-center gap-[12px]'>
                        <img src={Html} alt="" />
                        <ul>
                            <li className='font-[700] text-[#171E12] text-[20px]'>
                                HTML
                            </li>
                            <li className='text-[#3F4A36] text-[13px]'>
                                24 lessons
                            </li>
                        </ul>
                    </div>
                    <p className='text-[#3F4A36]'>
                        Semantic tags, forms, and
                        accessible page structure.
                    </p>
                </div>
                {/* Card-2 */}
                <div className='w-[252px] bg-white rounded-[16px] border-1 border-gray-600 shadow-md shadow-gray-600 p-[20px] flex items-start flex-col gap-[15px] transition-all duration-300 ease-in-out hover:-translate-y-2 cursor-pointer active:scale-95'>
                    <div className='flex items-center gap-[12px]'>
                        <img src={Css} alt="" />
                        <ul>
                            <li className='font-[700] text-[#171E12] text-[20px]'>
                                CSS
                            </li>
                            <li className='text-[#3F4A36] text-[13px]'>
                                30 lessons
                            </li>
                        </ul>
                    </div>
                    <p className='text-[#3F4A36]'>
                        Flexbox, CSS Grid, and
                        responsive layouts.
                    </p>
                </div>
                {/* Card-3 */}
                <div className='w-[252px] bg-white rounded-[16px] border-1 border-gray-600 shadow-md shadow-gray-600 p-[20px] flex items-start flex-col gap-[15px] transition-all duration-300 ease-in-out hover:-translate-y-2 cursor-pointer active:scale-95'>
                    <div className='flex items-center gap-[12px]'>
                        <img src={JavaScript} alt="" />
                        <ul>
                            <li className='font-[700] text-[#171E12] text-[20px]'>
                                JavaScript
                            </li>
                            <li className='text-[#3F4A36] text-[13px]'>
                                42 lessons
                            </li>
                        </ul>
                    </div>
                    <p className='text-[#3F4A36]'>
                        DOM events, async/await, and
                        ES6+ logic.
                    </p>
                </div>
                {/* Card-4 */}
                <div className='w-[252px] bg-white rounded-[16px] border-1 border-gray-600 shadow-md shadow-gray-600 p-[20px] flex items-start flex-col gap-[15px] transition-all duration-300 ease-in-out hover:-translate-y-2 cursor-pointer active:scale-95'>
                    <div className='flex items-center gap-[12px]'>
                        <img src={ReactRasm} alt="" />
                        <ul>
                            <li className='font-[700] text-[#171E12] text-[20px]'>
                                React.js
                            </li>
                            <li className='text-[#3F4A36] text-[13px]'>
                                36 lessons
                            </li>
                        </ul>
                    </div>
                    <p className='text-[#3F4A36]'>
                        Components, hooks, state, and
                        interactive UIs.
                    </p>
                </div>
                {/* Card-5 */}
                <div className='w-[252px] bg-white rounded-[16px] border-1 border-gray-600 shadow-md shadow-gray-600 p-[20px] flex items-start flex-col gap-[15px] transition-all duration-300 ease-in-out hover:-translate-y-2 cursor-pointer active:scale-95'>
                    <div className='flex items-center gap-[12px]'>
                        <img src={Python} alt="" />
                        <ul>
                            <li className='font-[700] text-[#171E12] text-[20px]'>
                                Python
                            </li>
                            <li className='text-[#3F4A36] text-[13px]'>
                                40 lessons
                            </li>
                        </ul>
                    </div>
                    <p className='text-[#3F4A36]'>
                        Functions, data structures, and
                        automation scripts.
                    </p>
                </div>
                {/* Card-6 */}
                <div className='w-[252px] bg-white rounded-[16px] border-1 border-gray-600 shadow-md shadow-gray-600 p-[20px] flex items-start flex-col gap-[15px] transition-all duration-300 ease-in-out hover:-translate-y-2 cursor-pointer active:scale-95'>
                    <div className='flex items-center gap-[12px]'>
                        <img src={TypeScript} alt="" />
                        <ul>
                            <li className='font-[700] text-[#171E12] text-[20px]'>
                                TypeScript
                            </li>
                            <li className='text-[#3F4A36] text-[13px]'>
                                28 lessons
                            </li>
                        </ul>
                    </div>
                    <p className='text-[#3F4A36]'>
                        Static types, interfaces, and
                        scalable apps.
                    </p>
                </div>
                {/* Card-7 */}
                <div className='w-[252px] bg-white rounded-[16px] border-1 border-gray-600 shadow-md shadow-gray-600 p-[20px] flex items-start flex-col gap-[15px] transition-all duration-300 ease-in-out hover:-translate-y-2 cursor-pointer active:scale-95'>
                    <div className='flex items-center gap-[12px]'>
                        <img src={Nodejs} alt="" />
                        <ul>
                            <li className='font-[700] text-[#171E12] text-[20px]'>
                                Node.js
                            </li>
                            <li className='text-[#3F4A36] text-[13px]'>
                                32 lessons
                            </li>
                        </ul>
                    </div>
                    <p className='text-[#3F4A36]'>
                        REST APIs, Express routing,
                        and server runtime.
                    </p>
                </div>
                {/* Card-8 */}
                <div className='w-[252px] bg-white rounded-[16px] border-1 border-gray-600 shadow-md shadow-gray-600 p-[20px] flex items-start flex-col gap-[15px] transition-all duration-300 ease-in-out hover:-translate-y-2 cursor-pointer active:scale-95'>
                    <div className='flex items-center gap-[12px]'>
                        <img src={Github} alt="" />
                        <ul>
                            <li className='font-[700] text-[#171E12] text-[20px]'>
                                Git & GitHub
                            </li>
                            <li className='text-[#3F4A36] text-[13px]'>
                                18 lessons
                            </li>
                        </ul>
                    </div>
                    <p className='text-[#3F4A36]'>
                        Branches, pull requests, and
                        merge workflows.
                    </p>
                </div>
                {/* Card-9 */}
                <div className='w-[252px] bg-white rounded-[16px] border-1 border-gray-600 shadow-md shadow-gray-600 p-[20px] flex items-start flex-col gap-[15px] transition-all duration-300 ease-in-out hover:-translate-y-2 cursor-pointer active:scale-95'>
                    <div className='flex items-center gap-[12px]'>
                        <img src={SQL} alt="" />
                        <ul>
                            <li className='font-[700] text-[#171E12] text-[20px]'>
                                SQL
                            </li>
                            <li className='text-[#3F4A36] text-[13px]'>
                                26 lessons
                            </li>
                        </ul>
                    </div>
                    <p className='text-[#3F4A36]'>
                        Queries, joins, aggregations,
                        and schema design.
                    </p>
                </div>
                {/* Card-10 */}
                <div className='w-[252px] bg-white rounded-[16px] border-1 border-gray-600 shadow-md shadow-gray-600 p-[20px] flex items-start flex-col gap-[15px] transition-all duration-300 ease-in-out hover:-translate-y-2 cursor-pointer active:scale-95'>
                    <div className='flex items-center gap-[12px]'>
                        <img src={UIdesign} alt="" />
                        <ul>
                            <li className='font-[700] text-[#171E12] text-[20px]'>
                                UI/UX Design
                            </li>
                            <li className='text-[#3F4A36] text-[13px]'>
                                22 lessons
                            </li>
                        </ul>
                    </div>
                    <p className='text-[#3F4A36]'>
                        Wireframing, design systems,
                        and usability.
                    </p>
                </div>
            </div>
        </>
    )
}

export default PopularPrograms