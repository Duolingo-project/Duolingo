
import React from 'react'
import Saidbar from '../Components/Saidebar.jsx'

const students = [
  { id: 1, name: 'Maya Kim', xp: 2840 },
  { id: 2, name: 'Devon Jones', xp: 2620 },
  { id: 3, name: 'Alex Rivera (You)', xp: 2450 },
  { id: 4, name: 'Sofia Rossi', xp: 2190 },
  { id: 5, name: 'Liam Nguyen', xp: 1980 },
  { id: 6, name: 'Diana Park', xp: 1740 },
]

const Leaderboard = () => {
  return (
    <div className="min-h-screen bg-[#F5F7FF] flex text-gray-800">

      <Saidbar />

      <main className="flex-1 min-w-0 p-4 md:p-8">

        <div className="mb-6">
          <h1 className="text-3xl font-bold">Leaderboard</h1>
          <p className="text-gray-500 mt-2">
            Compete with other learners and climb the league!
          </p>
        </div>

        <div className="bg-white border-2 border-dashed border-blue-300 rounded-2xl p-5 mb-6">
          <div className="flex flex-col sm:flex-row items-center gap-4">

            <div className="text-5xl">🏆</div>

            <div className="flex-1 text-center sm:text-left">
              <p className="text-xs font-bold text-yellow-600">
                WEEKLY CODING LEAGUE
              </p>

              <h2 className="text-xl font-bold">
                Gold League Standings
              </h2>

              <p className="text-sm text-gray-500">
                Top 5 learners progress to Diamond League in 6 days.
              </p>
            </div>

            <span className="bg-yellow-300 text-yellow-900 px-5 py-2 rounded-full font-bold">
              Gold
            </span>

          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6">

          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold">Weekly Rankings</h2>
            <span className="text-sm text-gray-500">Weekly XP</span>
          </div>

          <div className="space-y-3">

            {students.map((student, index) => (
              <div
                key={student.id}
                className={`rounded-xl p-4 flex items-center justify-between gap-3 ${index === 0 ? 'bg-yellow-100' :
                    index === 1 ? 'bg-gray-100' :
                      index === 2 ? 'bg-green-200' :
                        'bg-white border'
                  }`}
              >

                <div className="flex items-center gap-3">

                  <span className="font-bold w-6 text-center">
                    {index + 1}
                  </span>

                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-xl">
                    👤
                  </div>

                  <div>
                    <h3 className="font-bold text-sm md:text-base">
                      {student.name}
                    </h3>

                    <p className="text-xs text-gray-500">
                      Weekly learner
                    </p>
                  </div>

                </div>

                <span className="font-bold text-sm whitespace-nowrap">
                  {student.xp.toLocaleString()} XP
                </span>

              </div>
            ))}

          </div>
        </div>

      </main>
    </div>
  )
}

export default Leaderboard
