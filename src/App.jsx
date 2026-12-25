import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Learn from './pages/Learn'
import Courses from './pages/Courses'
import Leaderboard from './pages/Leaderboard'
import Profile from './pages/Profile'
import Landingpage from "./pages/Landingpage";
import Settings from './pages/settings'
import SignIn from "./pages/SignIn";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./Components/PrivateRoute";
import Track from "./pages/Track";
import Game from './pages/Game'

const App = () => {
  return (
    <>

      <Routes>
        <Route path='/Login' element={<Login />}></Route>
        <Route path='/Learn' element={<Learn />}></Route>
        <Route path='/Courses' element={<Courses />}></Route>
        <Route path='/Leaderboard' element={<Leaderboard />}></Route>
        <Route path='/Profile' element={<Profile />}></Route>
        <Route path='/Settings' element={<Settings />}></Route>
        <Route path="/track/:title" element={<Track />} />
         <Route path="/" element={<Landingpage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path='/game' element={<Game/>}></Route>
        <Route path="/dashboard" element={ <PrivateRoute> <Dashboard /> </PrivateRoute> } />
      </Routes>
    </>
  )
}

export default App
