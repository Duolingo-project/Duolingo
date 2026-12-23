import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Landingpage from './pages/Landingpage'
import Login from './pages/Login'
import Learn from './pages/Learn'
import Courses from './pages/Courses'
import Leaderboard from './pages/Leaderboard'
import Profile from './pages/Profile'
// import Settings from './pages/Settings'

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Landingpage />}></Route>
        <Route path='/Login' element={<Login />}></Route>
        <Route path='/Learn' element={<Learn />}></Route>
        <Route path='/Courses' element={<Courses />}></Route>
        <Route path='/Leaderboard' element={<Leaderboard />}></Route>
        <Route path='/Profile' element={<Profile />}></Route>
        {/* <Route path='/Settings' element={<Settings />}></Route> */}
      </Routes>
    </>
  )
}

export default App