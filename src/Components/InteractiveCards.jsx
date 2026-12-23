import React from 'react'
import CodeRasm from '../assets/CodeImg.svg'
import Strike from '../assets/Strike.svg'
import Paths from '../assets/Paths.svg'
import Kubok from '../assets/Kubok.svg'

const InteractiveCards = () => {
    return (
        <>
            <div className='flex items-center justify-between flex-wrap gap-[24px]'>
                {/* Card-1 */}
                <div className='Card w-[370px] border-3 border-[#D5DFCE] py-[24px] px-[26px] flex items-start flex-col gap-[12px] rounded-[16px] shadow-sm shadow-[#D5DFCE] hover:-translate-y-2 transition-all duration-300 cursor-pointer active:scale-95'>
                    <img src={CodeRasm} alt="" />
                    <p className='text-[20px] font-[700] text-[#171E12]'>
                        Interactive Code Challenges
                    </p>
                    <p className='text-[#3F4A36] text-[15px]'>
                        Fill-in-the-code blanks, live syntax debugging,
                        and multiple-choice architecture quizzes.
                    </p>
                </div>
                {/* Card-2 */}
                <div className='Card w-[370px] border-3 border-[#D5DFCE] py-[24px] px-[26px] flex items-start flex-col gap-[12px] rounded-[16px] shadow-sm shadow-[#D5DFCE] hover:-translate-y-2 transition-all duration-300 cursor-pointer active:scale-95'>
                    <img src={Strike} alt="" />
                    <p className='text-[20px] font-[700] text-[#171E12]'>
                        Daily Streaks & XP Leagues
                    </p>
                    <p className='text-[#3F4A36] text-[15px]'>
                        Build a daily coding habit with streak shields,
                        XP goals, and weekly developer leaderboards.
                    </p>
                </div>
                {/* Card-3 */}
                <div className='Card w-[370px] h-[212px] border-3 border-[#D5DFCE] py-[24px] px-[26px] flex items-start flex-col gap-[12px] rounded-[16px] shadow-sm shadow-[#D5DFCE] hover:-translate-y-2 transition-all duration-300 cursor-pointer active:scale-95'>
                    <img src={Paths} alt="" />
                    <p className='text-[20px] font-[700] text-[#171E12]'>
                        Guided Learning Paths
                    </p>
                    <p className='text-[#3F4A36] text-[15px]'>
                        Follow structured units from syntax basics to
                        full-stack projects with clear mastery
                        checkpoints.
                    </p>
                </div>
                {/* Card-4 */}
                <div className='Card w-[370px] h-[212px] border-3 border-[#D5DFCE] py-[24px] px-[26px] flex items-start flex-col gap-[12px] rounded-[16px] shadow-sm shadow-[#D5DFCE] hover:-translate-y-2 transition-all duration-300 cursor-pointer active:scale-95'>
                    <img src={Kubok} alt="" />
                    <p className='text-[20px] font-[700] text-[#171E12]'>
                        Skill Badges & Milestones
                    </p>
                    <p className='text-[#3F4A36] text-[15px]'>
                        Unlock verifiable badges as you complete
                        HTML, Python, React.js, and SQL tracks.
                    </p>
                </div>
            </div>
        </>
    )
}

export default InteractiveCards