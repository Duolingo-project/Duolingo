import { useEffect, useState } from 'react'
import CourseHeader from '../Components/CourseHeader'
import CourseCategory from '../Components/CourseCategory'
import CourseCard from '../Components/CourseCard'
import Saidbar from '../Components/Saidebar'

const Courses = () => {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    fetch('/src/dbcourse.json')
      .then((response) => {
        if (!response.ok) throw new Error('Failed to fetch courses')
        return response.json()
      })
      .then((data) => {
        setCourses(data.courses)
      })
      .catch((fetchError) => setError(fetchError.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className='flex gap-7  ' >
      <Saidbar />
      <div className='flex flex-col gap-7' >
        <br />
        <CourseHeader />

        <CourseCategory
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {error && <p className='text-red-600'>{error}</p>}
        {loading ? (
          <p>Loading courses...</p>
        ) : (
          <div className='flex flex-wrap gap-10  items-center '>
            {courses
              .filter((course) => activeCategory === 'All' || course.category === activeCategory)
              .map((course) => (
              <CourseCard key={course.id} course={course} />
              ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Courses