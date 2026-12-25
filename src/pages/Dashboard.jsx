import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../Firebase/Firebase";
import Sidebar from "../Components/Saidebar";

const weekDays = ["M", "T", "W", "T", "F", "S", "S"];

const leagueData = [
  { rank: 1, name: "Maya Kim", xp: "2,640 XP", me: false },
  { rank: 2, name: "Devon Jones", xp: "2,510 XP", me: false },
  { rank: 3, name: "Alex Rivera", xp: "2,450 XP", me: true },
  { rank: 4, name: "Sofia Rossi", xp: "2,190 XP", me: false },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [activeLesson, setActiveLesson] = useState(3);

  const savedUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  })();

  const userEmail = savedUser?.email || auth.currentUser?.email || "";

  useEffect(() => {
    if (!userEmail) return;

    const loadProfile = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/users?email=${encodeURIComponent(userEmail)}`
        );
        if (!res.ok) return;
        const rows = await res.json();
        if (rows.length > 0) {
          setProfile(rows[0]);
        } else if (savedUser) {
          setProfile(savedUser);
        }
      } catch {
        if (savedUser) setProfile(savedUser);
      }
    };

    loadProfile();
  }, [userEmail]);

  const handleLogout = async () => {
    localStorage.removeItem("user");
    try {
      await signOut(auth);
    } catch {}
    navigate("/signin");
  };

  const streakDays = profile?.streak ?? 14;
  const currentXp = profile?.xp ?? 35;

  return (
    <div className="min-h-screen bg-slate-50 flex text-slate-900">
      <Sidebar user={savedUser} profile={profile} onLogout={handleLogout} />

      <main className="flex-1 max-w-4xl mx-auto p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <p className="text-xs font-bold uppercase text-lime-700">
              Active Track
            </p>
            <h1 className="text-2xl font-bold">
              Python Fundamentals &amp; Data Structures
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-full bg-slate-200 text-xs font-semibold">
              Python
            </span>
            <button
              type="button"
              onClick={() => setActiveLesson(3)}
              className="px-4 py-2 rounded-lg bg-lime-500 hover:bg-lime-600 text-white text-sm font-semibold cursor-pointer"
            >
              Continue Lesson
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-lime-500 text-white p-6 mb-6">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <p className="text-xs uppercase font-semibold text-white/85">
                Unit 3 · 12 of 18 lessons complete
              </p>
              <h2 className="text-xl font-bold mt-1">
                Functions, Lists &amp; Comprehensions
              </h2>
              <p className="text-sm text-white/90 mt-1">
                Master reusable Python functions and filter data cleanly.
              </p>
            </div>
            <span className="text-2xl font-extrabold">68%</span>
          </div>
          <div className="h-2.5 rounded-full bg-white/30 overflow-hidden">
            <div className="h-full w-[68%] bg-white rounded-full" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold">Your Learning Path</h3>
            <span className="text-xs text-slate-500">5 lessons in Unit 3</span>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">
                Completed
              </p>
              <p className="font-semibold text-sm">1. Defining Functions</p>
            </div>
            <span className="text-xs text-slate-500">+15 XP</span>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">
                Completed
              </p>
              <p className="font-semibold text-sm">2. Parameters &amp; Return</p>
            </div>
            <span className="text-xs text-slate-500">+20 XP</span>
          </div>

          <div className="p-4 rounded-xl border-2 border-lime-500 bg-lime-50/50 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold text-lime-700 uppercase">
                Current Lesson
              </p>
              <p className="font-semibold text-sm">3. List Filtering &amp; Modulo</p>
              <p className="text-xs text-slate-500">Interact with code editor</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500">+25 XP</span>
              <button
                type="button"
                onClick={() => setActiveLesson(3)}
                className="px-3.5 py-1.5 rounded-lg bg-lime-500 text-white text-xs font-bold cursor-pointer"
              >
                {activeLesson === 3 ? "Start" : "Open"}
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 flex items-center justify-between opacity-75">
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">
                Locked
              </p>
              <p className="font-semibold text-sm">4. Dictionaries &amp; Keys</p>
            </div>
            <span className="text-xs text-slate-500">+25 XP</span>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold text-amber-600 uppercase">
                Unit Challenge
              </p>
              <p className="font-semibold text-sm">5. Unit 3 Mastery Quiz</p>
            </div>
            <span className="text-xs text-slate-500">+50 XP</span>
          </div>
        </div>
      </main>

      <aside className="hidden xl:block w-72 shrink-0 bg-white border-l border-slate-200 p-5 space-y-4">
        <div className="border border-slate-200 rounded-xl p-4">
          <p className="font-bold text-sm">{streakDays} Day Streak</p>
          <p className="text-xs text-slate-500 mb-3">
            You coded every day this week!
          </p>
          <div className="grid grid-cols-7 gap-1 text-center">
            {weekDays.map((day, idx) => (
              <div key={`${day}-${idx}`}>
                <span className="block text-[10px] text-slate-400">{day}</span>
                <span className="inline-flex w-6 h-6 items-center justify-center rounded-full bg-lime-500 text-white text-xs font-bold">
                  ✓
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-slate-200 rounded-xl p-4">
          <p className="font-bold text-sm">Daily Goal</p>
          <p className="text-xs text-slate-500 mb-2">
            {currentXp} / 50 XP earned today
          </p>
          <div className="h-2 rounded-full bg-slate-100 overflow-hidden mb-2">
            <div className="h-full w-[70%] bg-lime-500" />
          </div>
          <p className="text-xs text-slate-500">
            Complete 1 more lesson to hit your 50 XP target.
          </p>
        </div>

        <div className="border border-slate-200 rounded-xl p-4">
          <div className="flex justify-between items-center mb-3">
            <p className="font-bold text-sm">Gold League</p>
            <span className="text-xs text-amber-600 font-semibold">
              Top 3 advance
            </span>
          </div>
          <div className="space-y-2">
            {leagueData.map((row) => (
              <div
                key={row.rank}
                className={`flex items-center justify-between px-2.5 py-2 rounded-lg text-xs ${
                  row.me ? "bg-lime-100 font-bold" : "bg-slate-50"
                }`}
              >
                <span className="truncate">
                  {row.rank}. {row.name}
                </span>
                <span className="text-slate-600">{row.xp}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
