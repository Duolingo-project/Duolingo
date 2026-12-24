import React from 'react'

const categories = ['All', 'Frontend', 'Backend & Data', 'Tools & UX']

const CourseCategory = ({ activeCategory = 'All', onCategoryChange }) => {
  return (
    <div className='flex gap-2 items-center'>
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onCategoryChange(category)}
          className={activeCategory === category
            ? 'btn btn-success btn-sm rounded-full cursor-pointer active:scale-95 transition-transform'
            : 'text-black border border-gray-300 btn-sm rounded-full px-2 cursor-pointer active:scale-95 transition-transform'}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

export default CourseCategory
