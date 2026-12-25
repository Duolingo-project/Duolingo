
import { useState } from "react";

export default function Settings() {
  const [goal, setGoal] = useState(50);
  const [reminder, setReminder] = useState(true);
  const [autocomplete, setAutocomplete] = useState(true);
  const [sound, setSound] = useState(false);

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const xp = [35, 65, 45, 90, 55, 75, 40];

  return (
    <div className="min-h-screen bg-white p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-2xl font-bold text-gray-900">
          Learning & Account Settings
        </h1>
        <p className="text-sm text-gray-500 mt-2 mb-8">
          Customize your daily XP target, code editor preferences, and streak reminders.
        </p>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-7">

          {/* LEFT SETTINGS */}
          <div className="xl:col-span-2 space-y-6">

            <section className="border rounded-2xl p-6">
              <h2 className="font-bold mb-5">Daily XP Goal</h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { name: "Casual", value: 20 },
                  { name: "Regular", value: 50 },
                  { name: "Intense", value: 100 }
                ].map(item => (
                  <button
                    key={item.value}
                    onClick={() => setGoal(item.value)}
                    className={`text-left border rounded-xl p-4 transition ${
                      goal === item.value
                        ? "bg-lime-200 border-lime-400"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {item.value} XP / day
                    </p>
                  </button>
                ))}
              </div>
            </section>

            <section className="border rounded-2xl p-6">
              <h2 className="font-bold mb-5">Preferences</h2>

              {[
                {
                  title: "Streak Reminder Notifications",
                  desc: "Receive a daily reminder to maintain your learning streak.",
                  value: reminder,
                  change: setReminder
                },
                {
                  title: "Syntax Autocomplete Hints",
                  desc: "Show hints and suggestions while coding.",
                  value: autocomplete,
                  change: setAutocomplete
                },
                {
                  title: "Sound Effects",
                  desc: "Play celebratory sounds on correct answers and level-ups.",
                  value: sound,
                  change: setSound
                }
              ].map((item, i) => (
                <div
                  key={item.title}
                  className={`flex items-center justify-between py-5 ${
                    i !== 2 ? "border-b" : ""
                  }`}
                >
                  <div>
                    <h3 className="font-semibold text-sm">{item.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {item.desc}
                    </p>
                  </div>

                  <button
                    onClick={() => item.change(!item.value)}
                    className={`w-12 h-6 rounded-full p-1 transition ${
                      item.value ? "bg-emerald-400" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`block w-4 h-4 bg-white rounded-full transition ${
                        item.value ? "translate-x-6" : ""
                      }`}
                    />
                  </button>
                </div>
              ))}
            </section>

            <div className="flex justify-between items-center">
              <button className="bg-red-50 text-red-600 rounded-full px-5 py-3 text-sm font-semibold hover:bg-red-100">
                Sign Out
              </button>

              <button
                onClick={() => alert("Settings saved!")}
                className="bg-emerald-700 text-white rounded-full px-7 py-3 text-sm font-semibold hover:bg-emerald-800"
              >
                Save Changes
              </button>
            </div>

          </div>

          {/* RIGHT LEARNING OVERVIEW */}
          <div className="space-y-6">

            <section className="bg-lime-50 border border-lime-100 rounded-2xl p-6">
              <h2 className="font-bold text-gray-900">
                Learning Overview
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Your learning journey at a glance.
              </p>

              <div className="grid grid-cols-2 gap-3 mt-6">
                <div className="bg-white rounded-xl p-4">
                  <p className="text-xs text-gray-500">Total XP</p>
                  <h3 className="text-2xl font-bold text-emerald-700 mt-1">
                    2,450
                  </h3>
                </div>
                <div className="bg-white rounded-xl p-4">
                  <p className="text-xs text-gray-500">Current Level</p>
                  <h3 className="text-2xl font-bold mt-1">12</h3>
                </div>
                <div className="bg-white rounded-xl p-4">
                  <p className="text-xs text-gray-500">Day Streak</p>
                  <h3 className="text-2xl font-bold mt-1">🔥 7</h3>
                </div>
                <div className="bg-white rounded-xl p-4">
                  <p className="text-xs text-gray-500">Lessons</p>
                  <h3 className="text-2xl font-bold mt-1">48</h3>
                </div>
              </div>
            </section>

            <section className="border rounded-2xl p-6">
              <h2 className="font-bold">Weekly XP</h2>
              <p className="text-xs text-gray-500 mt-1">
                Your activity this week.
              </p>

              <div className="flex items-end justify-between gap-3 h-36 mt-6">
                {xp.map((value, i) => (
                  <div key={days[i]} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full bg-gray-100 rounded-t-lg h-28 flex items-end overflow-hidden">
                      <div
                        className="w-full bg-lime-400 rounded-t-lg"
                        style={{ height: `${value}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">
                      {days[i]}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="border rounded-2xl p-6">
              <h2 className="font-bold">Achievements 🏆</h2>

              <div className="space-y-4 mt-5">
                <div className="flex items-center gap-3">
                  <div className="bg-yellow-100 rounded-xl p-3 text-xl">🔥</div>
                  <div>
                    <h3 className="text-sm font-semibold">7 Day Streak</h3>
                    <p className="text-xs text-gray-500">Keep learning every day!</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 rounded-xl p-3 text-xl">💎</div>
                  <div>
                    <h3 className="text-sm font-semibold">XP Collector</h3>
                    <p className="text-xs text-gray-500">Earned 2,450 XP</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-purple-100 rounded-xl p-3 text-xl">🚀</div>
                  <div>
                    <h3 className="text-sm font-semibold">Fast Learner</h3>
                    <p className="text-xs text-gray-500">Completed 48 lessons</p>
                  </div>
                </div>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}
