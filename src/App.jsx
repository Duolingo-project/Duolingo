import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Landingpage from './pages/Landingpage'
import Login from './pages/Login'
import Learn from './pages/Learn'
import Courses from './pages/Courses'
import Leaderboard from './pages/Leaderboard'
import Profile from './pages/Profile'
<<<<<<< HEAD
<<<<<<< HEAD
import Settings from './pages/Settings'
// import Landingpage from "./pages/Landingpage";git 
import SignIn from "./pages/SignIn";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./Components/PrivateRoute";
=======
// import Settings from './pages/Settings'
>>>>>>> be0bacc4e2bd33984e90d96b59fad7b309529923
=======
import Settings from './pages/settings'
import SignIn from "./pages/SignIn";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./Components/PrivateRoute";
>>>>>>> e78b9a6f9ced736b947ac53a4615e4aff09ee11a

const App = () => {
  return (
    <>

      <Routes>
        <Route path='/Login' element={<Login />}></Route>
        <Route path='/Learn' element={<Learn />}></Route>
        <Route path='/Courses' element={<Courses />}></Route>
        <Route path='/Leaderboard' element={<Leaderboard />}></Route>
        <Route path='/Profile' element={<Profile />}></Route>
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> e78b9a6f9ced736b947ac53a4615e4aff09ee11a
        <Route path='/Settings' element={<Settings />}></Route>
         <Route path="/" element={<Landingpage />} />

        <Route path="/signin" element={<SignIn />} />

        <Route path="/dashboard" element={ <PrivateRoute> <Dashboard /> </PrivateRoute> } />
<<<<<<< HEAD
=======
        {/* <Route path='/Settings' element={<Settings />}></Route> */}
>>>>>>> be0bacc4e2bd33984e90d96b59fad7b309529923
=======
>>>>>>> e78b9a6f9ced736b947ac53a4615e4aff09ee11a
      </Routes>
    </>
  )
}

export default App
