import React, { useEffect, useState } from 'react'
import CourseHeader from '../Components/CourseHeader'
import CourseCategory from '../Components/CourseCategory'
import CourseCard from '../Components/CourseCard'

const Courses = () => {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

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
    <div className='min-h-screen w-full px-[5%] bg-white flex flex-col gap-7 p-7'>
      <CourseHeader />

      <CourseCategory />

      {error && <p className='text-red-600'>{error}</p>}
      {loading ? (
        <p>Loading courses...</p>
      ) : (
        <div className='flex flex-wrap gap-10  items-center '>
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Courses