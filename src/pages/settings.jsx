import { useState } from "react";
function Settings() {
  const [goal, setGoal] = useState("Regular");

  const [preferences, setPreferences] = useState({
    streak: true,
    autocomplete: true,
    sound: false,
  });

  const togglePreference = (key) => {
    setPreferences({
      ...preferences,
      [key]: !preferences[key],
    });
  };

  const saveSettings = () => {
    localStorage.setItem("goal", goal);
    localStorage.setItem(
      "preferences",
      JSON.stringify(preferences)
    );

    alert("Settings saved successfully!");
  };

  return (
    <div className="min-h-screen bg-[#1e1e1e] p-5 md:p-10">

      <h2 className="text-gray-400 text-sm mb-4">
        Settings
      </h2>

      <div className="max-w-6xl min-h-[600px] mx-auto bg-white flex flex-col md:flex-row">

        <aside className="w-full md:w-52 border-r border-gray-200 p-5 flex flex-col">

          <h1 className="font-bold text-lg mb-10">
            <span className="bg-lime-400 rounded p-1 mr-2">🟩</span>
            CodeLeap
          </h1>

          <div className="flex flex-col gap-2 text-sm">

            {[
              ["♧", "Learn"],
              ["▦", "Courses"],
              ["⚒", "Practice Lab"],
              ["♙", "Leaderboard"],
              ["♟", "Profile"],
              ["⚙", "Settings"],
            ].map(([icon, name]) => (
              <button
                key={name}
                className={`text-left p-3 rounded-lg ${
                  name === "Settings"
                    ? "bg-lime-200 border border-lime-500 font-bold"
                    : "hover:bg-gray-100"
                }`}
              >
                {icon} &nbsp; {name}
              </button>
            ))}

          </div>

          <div className="mt-auto bg-gray-50 border rounded-xl p-3 flex items-center gap-2 mt-10">
            <div className="avatar placeholder">
              <div className="bg-lime-200 text-xl rounded-full w-9">
                👨🏻
              </div>
            </div>

            <div className="text-xs">
              <p className="font-bold">Alex Rivera</p>
              <p className="text-gray-500">Level 2 · 2,450 XP</p>
            </div>
          </div>

        </aside>

        <main className="flex-1 p-6 md:p-10">

          <h2 className="text-xl font-bold">
            Learning & Account Settings
          </h2>

          <p className="text-xs text-gray-500 mt-2 mb-8">
            Customize your daily XP target, code editor preferences,
            and streak reminders.
          </p>

          <div className="border rounded-2xl p-5 max-w-2xl mb-5">

            <h3 className="font-bold text-sm mb-4">
              Daily XP Goal
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

              {[
                { name: "Casual", xp: "20 XP / day" },
                { name: "Regular", xp: "50 XP / day" },
                { name: "Intense", xp: "100 XP / day" },
              ].map((item) => (

                <button
                  key={item.name}
                  onClick={() => setGoal(item.name)}
                  className={`border rounded-xl p-3 text-left transition ${
                    goal === item.name
                      ? "bg-lime-200 border-green-600"
                      : "bg-white hover:bg-gray-50"
                  }`}
                >
                  <p className="font-bold text-xs">
                    {item.name}
                  </p>

                  <p className="text-[10px] text-gray-500 mt-1">
                    {item.xp}
                  </p>
                </button>

              ))}

            </div>
          </div>

          <div className="border rounded-2xl p-5 max-w-2xl">

            <h3 className="font-bold text-sm mb-4">
              Preferences
            </h3>

            <div className="flex justify-between items-center py-4 border-b">

              <div>
                <p className="font-bold text-xs">
                  Streak Reminder Notifications
                </p>

                <p className="text-[10px] text-gray-500 mt-1">
                  Receive a daily reminder to maintain your learning streak.
                </p>
              </div>

              <input
                type="checkbox"
                className="toggle toggle-success toggle-sm"
                checked={preferences.streak}
                onChange={() => togglePreference("streak")}
              />

            </div>

            <div className="flex justify-between items-center py-4 border-b">

              <div>
                <p className="font-bold text-xs">
                  Syntax Autocomplete Hints
                </p>

                <p className="text-[10px] text-gray-500 mt-1">
                  Show hints and suggestions while coding.
                </p>
              </div>

              <input
                type="checkbox"
                className="toggle toggle-success toggle-sm"
                checked={preferences.autocomplete}
                onChange={() => togglePreference("autocomplete")}
              />

            </div>

            <div className="flex justify-between items-center py-4">

              <div>
                <p className="font-bold text-xs">
                  Sound Effects
                </p>

                <p className="text-[10px] text-gray-500 mt-1">
                  Play celebratory sounds on correct answers and level-ups.
                </p>
              </div>

              <input
                type="checkbox"
                className="toggle toggle-success toggle-sm"
                checked={preferences.sound}
                onChange={() => togglePreference("sound")}
              />

            </div>

          </div>

          <div className="max-w-2xl flex justify-between items-center mt-7">

            <button
              className="btn btn-sm bg-red-100 text-red-700 border-none rounded-full"
              onClick={() => alert("Signed out!")}
            >
              Sign Out
            </button>

            <button
              className="btn btn-sm bg-green-800 hover:bg-green-900 text-white border-none rounded-full px-6"
              onClick={saveSettings}
            >
              Save Changes
            </button>

          </div>

        </main>

      </div>
    </div>
  );
}

export default Settings;