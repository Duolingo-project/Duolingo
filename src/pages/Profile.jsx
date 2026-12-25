
import React, { useState } from 'react'
import Sidebar from "../Components/Saidebar"

const Profile = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const [name, setName] = useState(
    localStorage.getItem('profileName') || user?.name || 'User'
  )

  const [photo, setPhoto] = useState(
    localStorage.getItem('profilePhoto') || ''
  )

  const [editing, setEditing] = useState(false)
  const [newName, setNewName] = useState(name)

  const handlePhotoChange = (e) => {
    const file = e.target.files[0]

    if (file) {
      const reader = new FileReader()

      reader.onloadend = () => {
        localStorage.setItem('profilePhoto', reader.result)
        setPhoto(reader.result)
      }

      reader.readAsDataURL(file)
    }
  }

  const handleSave = () => {
    if (!newName.trim()) return

    setName(newName.trim())
    localStorage.setItem('profileName', newName.trim())
    setEditing(false)
  }

  return (
    <div className="flex min-h-screen">

      {/* SIDEBAR */}
      <Sidebar />

      {/* PROFILE CONTENT */}
      <main className="flex-1 min-w-0 bg-[#F5F7FF] p-5 md:p-8">

        {/* PROFILE HEADER */}
        <div className="bg-white rounded-2xl border p-6 flex flex-col sm:flex-row items-center gap-5">

          <div className="relative w-20 h-20">
            <img
              src={photo || 'https://placehold.co/100x100?text=Profile'}
              className="w-20 h-20 rounded-full object-cover border-4 border-green-400"
              alt="Profile"
            />

            <label className="absolute bottom-0 right-0 bg-green-500 text-white p-2 rounded-full cursor-pointer">
              📷
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePhotoChange}
              />
            </label>
          </div>

          <div className="flex-1 text-center sm:text-left">
            {editing ? (
              <input
                className="input input-bordered w-full max-w-xs"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
            ) : (
              <>
                <h2 className="text-xl font-bold">{name}</h2>
                <p className="text-sm text-gray-500 mt-2">
                  Welcome to your profile!
                </p>
              </>
            )}
          </div>

          <button
            onClick={editing ? handleSave : () => {
              setNewName(name)
              setEditing(true)
            }}
            className="btn btn-outline rounded-xl"
          >
            {editing ? 'Save Profile' : '✏️ Edit Profile'}
          </button>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-6">

          <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center text-2xl">
              ⚡
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-gray-800">2,450 XP</h3>
              <p className="text-xs text-gray-500">Total XP Earned</p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-2xl">
              🔥
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-gray-800">14 Days</h3>
              <p className="text-xs text-gray-500">Current Streak</p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-2xl">
              ⚙️
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-gray-800">3 Tracks</h3>
              <p className="text-xs text-gray-500">Completed Courses</p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center text-2xl">
              🏆
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-gray-800">Gold #3</h3>
              <p className="text-xs text-gray-500">Weekly League</p>
            </div>
          </div>

        </div>

        {/* COURSES AND WEEKLY ACTIVITY */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-6">

          {/* COURSES PROGRESS */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  Courses Progress
                </h2>
                <p className="text-sm text-gray-500">
                  Your learning journey
                </p>
              </div>

              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-2xl">
                📚
              </div>
            </div>

            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Completed Courses</span>
              <span className="font-bold text-green-600">3 / 5</span>
            </div>

            <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
              <div className="w-[60%] h-full bg-green-500 rounded-full"></div>
            </div>

            <p className="text-sm text-gray-500 mt-4">
              Great progress! Keep learning.
            </p>
          </div>

          {/* WEEKLY ACTIVITY */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  Weekly Activity
                </h2>
                <p className="text-sm text-gray-500">
                  Your activity this week
                </p>
              </div>

              <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center text-2xl">
                📊
              </div>
            </div>

            <div className="flex items-end justify-between h-32 gap-3">
              {[
                { day: 'Mon', height: '50%' },
                { day: 'Tue', height: '80%' },
                { day: 'Wed', height: '40%' },
                { day: 'Thu', height: '100%' },
                { day: 'Fri', height: '65%' },
                { day: 'Sat', height: '90%' },
                { day: 'Sun', height: '30%' },
              ].map((item) => (
                <div
                  key={item.day}
                  className="flex-1 flex flex-col items-center gap-2 h-full"
                >
                  <div className="flex-1 w-full flex items-end">
                    <div
                      style={{ height: item.height }}
                      className="w-full bg-green-400 hover:bg-green-500 rounded-t-lg transition"
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500">{item.day}</span>
                </div>
              ))}
            </div>

            <p className="text-sm text-gray-500 mt-4">
              Keep your learning streak alive!
            </p>
          </div>

        </div>

        {/* DAILY MISSIONS */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mt-6">

          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                Daily Missions 🎯
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Complete missions and earn XP!
              </p>
            </div>

            <span className="text-sm font-semibold text-green-600">
              0 / 6 Completed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {[
              { title: 'Complete 1 Lesson', xp: 20, icon: '📚', progress: 0, total: 1 },
              { title: 'Earn 50 XP', xp: 30, icon: '⭐', progress: 0, total: 50 },
              { title: 'Practice for 10 Minutes', xp: 25, icon: '🔥', progress: 0, total: 10 },
              { title: 'Answer 5 Questions', xp: 20, icon: '🎯', progress: 0, total: 5 },
              { title: 'Learn 5 New Words', xp: 25, icon: '📖', progress: 0, total: 5 },
              { title: 'Complete 1 Course Unit', xp: 40, icon: '🏆', progress: 0, total: 1 },
            ].map((mission, index) => (

              <div
                key={index}
                className="border border-gray-100 rounded-xl p-4 hover:shadow-md transition"
              >
                <div className="flex items-center gap-3">

                  <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-2xl">
                    {mission.icon}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">
                      {mission.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {mission.progress} / {mission.total} completed
                    </p>
                  </div>

                  <span className="text-sm font-bold text-yellow-500">
                    +{mission.xp} XP
                  </span>

                </div>

                <div className="w-full h-2 bg-gray-100 rounded-full mt-4 overflow-hidden">
                  <div
                    className="h-full bg-green-400 rounded-full"
                    style={{
                      width: `${(mission.progress / mission.total) * 100}%`
                    }}
                  ></div>
                </div>
              </div>

            ))}

          </div>
        </div>

      </main>
    </div>
  )
}

export default Profile
