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
import LessonQuiz from './pages/LessonQuiz'
import Game from './pages/Game'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Landingpage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/Learn" element={<Learn />} />
      <Route path="/Courses" element={<Courses />} />
      <Route path="/Leaderboard" element={<Leaderboard />} />
      <Route path="/Profile" element={<Profile />} />
      <Route path="/Settings" element={<Settings />} />
      <Route path="/track/:title" element={<Track />} />
      <Route path='/Lessons' element={<LessonQuiz />}></Route>
      <Route path='/game' element={<Game/>}></Route>
      <Route
        path="/lesson/:lessonId"
        element={
          <PrivateRoute>
            <LessonQuiz />
          </PrivateRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />
    </Routes>
  );
};

export default App;