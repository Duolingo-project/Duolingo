import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Landingpage from './pages/Landingpage'
import Login from './pages/Login'
import Learn from './pages/Learn'
import Courses from './pages/Courses'
import Leaderboard from './pages/Leaderboard'
import Profile from './pages/Profile'
<<<<<<< HEAD
// import Settings from './pages/Settings'
=======
import Settings from './pages/Settings'
// import Landingpage from "./pages/Landingpage";
import SignIn from "./pages/SignIn";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./Components/PrivateRoute";
>>>>>>> 6aa4a0782c93b7089cd78f13cf1aa800ffd7b885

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
<<<<<<< HEAD
        {/* <Route path='/Settings' element={<Settings />}></Route> */}
=======
        <Route path='/Settings' element={<Settings />}></Route>
         <Route path="/" element={<Landingpage />} />

        <Route path="/signin" element={<SignIn />} />

        <Route path="/dashboard" element={ <PrivateRoute> <Dashboard /> </PrivateRoute> } />
>>>>>>> 6aa4a0782c93b7089cd78f13cf1aa800ffd7b885
      </Routes>
    </>
  )
}

export default App