import React from 'react'

const CourseCategory = () => {
    return (
        <div>
            <div className='flex gap-2 items-center' >
                <button className="btn btn-success btn-sm rounded-full cursor-pointer active:scale-95 transition-transform">
                    All
                </button>
                <button className="text-black border border-gray-300 btn-sm rounded-full p-[5px] cursor-pointer active:scale-95 transition-transform">
                    Frontend
                </button>
                <button className="text-black border border-gray-300 btn-sm rounded-full p-[5px] cursor-pointer active:scale-95 transition-transform">
                    Backend & Data
                </button>
                <button className="text-black border border-gray-300 btn-sm rounded-full p-[5px] cursor-pointer active:scale-95 transition-transform">
                    Tools & UX
                </button>
            </div>
        </div>
    )
}

export default CourseCategory