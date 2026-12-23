import React from 'react'

const CourseHeader = () => {
    return (
        <div>
            <div className="container"></div>
            <div className='flex flex-col gap-2' >
                <p className='text-[#2B6C00] text-[13px]' >IT & PROGRAMMING CURRICULUM </p>
                <h1 className='text-[36px] text-[#171E12] ' >All 10 Interactive Courses</h1>
                <p className='text-[15px] text-[#3F4A36]' >Pick a track to view its unit syllabus or resume where you left off.</p>
            </div>
        </div>
    )
}

export default CourseHeader