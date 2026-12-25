// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { signOut } from "firebase/auth";
// import { auth } from "../Firebase/Firebase";
// import Sidebar from "../Components/Saidbar";

// const weekDays = ["M", "T", "W", "T", "F", "S", "S"];

// const leagueData = [
//   { rank: 1, name: "Maya Kim", xp: "2,640 XP", me: false },
//   { rank: 2, name: "Devon Jones", xp: "2,510 XP", me: false },
//   { rank: 3, name: "Alex Rivera", xp: "2,450 XP", me: true },
//   { rank: 4, name: "Sofia Rossi", xp: "2,190 XP", me: false },
// ];

// export default function Dashboard() {
//   const navigate = useNavigate();
//   const [profile, setProfile] = useState(null);
//   const [activeLesson, setActiveLesson] = useState(3);

//   const savedUser = (() => {
//     try {
//       return JSON.parse(localStorage.getItem("user") || "null");
//     } catch {
//       return null;
//     }
//   })();

//   const userEmail = savedUser?.email || auth.currentUser?.email || "";

//   useEffect(() => {
//     if (!userEmail) return;

//     const loadProfile = async () => {
//       try {
//         const res = await fetch(
//           `http://localhost:5000/users?email=${encodeURIComponent(userEmail)}`
//         );
//         if (!res.ok) return;
//         const rows = await res.json();
//         if (rows.length > 0) {
//           setProfile(rows[0]);
//         } else if (savedUser) {
//           setProfile(savedUser);
//         }
//       } catch {
//         if (savedUser) setProfile(savedUser);
//       }
//     };

//     loadProfile();
//   }, [userEmail]);

//   const handleLogout = async () => {
//     localStorage.removeItem("user");
//     try {
//       await signOut(auth);
//     } catch {}
//     navigate("/signin");
//   };

//   const streakDays = profile?.streak ?? 14;
//   const currentXp = profile?.xp ?? 35;

//   return (
//     <div className="min-h-screen bg-slate-50 flex text-slate-900">
//       <Sidebar user={savedUser} profile={profile} onLogout={handleLogout} />

//       <main className="flex-1 max-w-4xl mx-auto p-6">
//         <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
//           <div>
//             <p className="text-xs font-bold uppercase text-lime-700">
//               Active Track
//             </p>
//             <h1 className="text-2xl font-bold">
//               Python Fundamentals &amp; Data Structures
//             </h1>
//           </div>
//           <div className="flex items-center gap-2">
//             <span className="px-3 py-1.5 rounded-full bg-slate-200 text-xs font-semibold">
//               Python
//             </span>
//             <button
//               type="button"
//               onClick={() => setActiveLesson(3)}
//               className="px-4 py-2 rounded-lg bg-lime-500 hover:bg-lime-600 text-white text-sm font-semibold cursor-pointer"
//             >
//               Continue Lesson
//             </button>
//           </div>
//         </div>

//         <div className="rounded-2xl bg-lime-500 text-white p-6 mb-6">
//           <div className="flex items-start justify-between gap-4 mb-3">
//             <div>
//               <p className="text-xs uppercase font-semibold text-white/85">
//                 Unit 3 · 12 of 18 lessons complete
//               </p>
//               <h2 className="text-xl font-bold mt-1">
//                 Functions, Lists &amp; Comprehensions
//               </h2>
//               <p className="text-sm text-white/90 mt-1">
//                 Master reusable Python functions and filter data cleanly.
//               </p>
//             </div>
//             <span className="text-2xl font-extrabold">68%</span>
//           </div>
//           <div className="h-2.5 rounded-full bg-white/30 overflow-hidden">
//             <div className="h-full w-[68%] bg-white rounded-full" />
//           </div>
//         </div>

//         <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
//           <div className="flex items-center justify-between mb-2">
//             <h3 className="font-bold">Your Learning Path</h3>
//             <span className="text-xs text-slate-500">5 lessons in Unit 3</span>
//           </div>

//           <div className="p-4 rounded-xl border border-slate-200 flex items-center justify-between">
//             <div>
//               <p className="text-[11px] font-bold text-slate-400 uppercase">
//                 Completed
//               </p>
//               <p className="font-semibold text-sm">1. Defining Functions</p>
//             </div>
//             <span className="text-xs text-slate-500">+15 XP</span>
//           </div>

//           <div className="p-4 rounded-xl border border-slate-200 flex items-center justify-between">
//             <div>
//               <p className="text-[11px] font-bold text-slate-400 uppercase">
//                 Completed
//               </p>
//               <p className="font-semibold text-sm">2. Parameters &amp; Return</p>
//             </div>
//             <span className="text-xs text-slate-500">+20 XP</span>
//           </div>

//           <div className="p-4 rounded-xl border-2 border-lime-500 bg-lime-50/50 flex items-center justify-between">
//             <div>
//               <p className="text-[11px] font-bold text-lime-700 uppercase">
//                 Current Lesson
//               </p>
//               <p className="font-semibold text-sm">3. List Filtering &amp; Modulo</p>
//               <p className="text-xs text-slate-500">Interact with code editor</p>
//             </div>
//             <div className="flex items-center gap-3">
//               <span className="text-xs text-slate-500">+25 XP</span>
//               <button
//                 type="button"
//                 onClick={() => setActiveLesson(3)}
//                 className="px-3.5 py-1.5 rounded-lg bg-lime-500 text-white text-xs font-bold cursor-pointer"
//               >
//                 {activeLesson === 3 ? "Start" : "Open"}
//               </button>
//             </div>
//           </div>

//           <div className="p-4 rounded-xl border border-slate-200 flex items-center justify-between opacity-75">
//             <div>
//               <p className="text-[11px] font-bold text-slate-400 uppercase">
//                 Locked
//               </p>
//               <p className="font-semibold text-sm">4. Dictionaries &amp; Keys</p>
//             </div>
//             <span className="text-xs text-slate-500">+25 XP</span>
//           </div>

//           <div className="p-4 rounded-xl border border-slate-200 flex items-center justify-between">
//             <div>
//               <p className="text-[11px] font-bold text-amber-600 uppercase">
//                 Unit Challenge
//               </p>
//               <p className="font-semibold text-sm">5. Unit 3 Mastery Quiz</p>
//             </div>
//             <span className="text-xs text-slate-500">+50 XP</span>
//           </div>
//         </div>
//       </main>

//       <aside className="hidden xl:block w-72 shrink-0 bg-white border-l border-slate-200 p-5 space-y-4">
//         <div className="border border-slate-200 rounded-xl p-4">
//           <p className="font-bold text-sm">{streakDays} Day Streak</p>
//           <p className="text-xs text-slate-500 mb-3">
//             You coded every day this week!
//           </p>
//           <div className="grid grid-cols-7 gap-1 text-center">
//             {weekDays.map((day, idx) => (
//               <div key={`${day}-${idx}`}>
//                 <span className="block text-[10px] text-slate-400">{day}</span>
//                 <span className="inline-flex w-6 h-6 items-center justify-center rounded-full bg-lime-500 text-white text-xs font-bold">
//                   ✓
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="border border-slate-200 rounded-xl p-4">
//           <p className="font-bold text-sm">Daily Goal</p>
//           <p className="text-xs text-slate-500 mb-2">
//             {currentXp} / 50 XP earned today
//           </p>
//           <div className="h-2 rounded-full bg-slate-100 overflow-hidden mb-2">
//             <div className="h-full w-[70%] bg-lime-500" />
//           </div>
//           <p className="text-xs text-slate-500">
//             Complete 1 more lesson to hit your 50 XP target.
//           </p>
//         </div>

//         <div className="border border-slate-200 rounded-xl p-4">
//           <div className="flex justify-between items-center mb-3">
//             <p className="font-bold text-sm">Gold League</p>
//             <span className="text-xs text-amber-600 font-semibold">
//               Top 3 advance
//             </span>
//           </div>
//           <div className="space-y-2">
//             {leagueData.map((row) => (
//               <div
//                 key={row.rank}
//                 className={`flex items-center justify-between px-2.5 py-2 rounded-lg text-xs ${
//                   row.me ? "bg-lime-100 font-bold" : "bg-slate-50"
//                 }`}
//               >
//                 <span className="truncate">
//                   {row.rank}. {row.name}
//                 </span>
//                 <span className="text-slate-600">{row.xp}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </aside>
//     </div>
//   );
// }

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../Firebase/Firebase';
import Sidebar from '../Components/Saidbar';

const LESSONS = [
  { id: 1, tag: 'COMPLETED', title: '1. Defining Functions', subtitle: '', xp: '+15 XP' },
  { id: 2, tag: 'COMPLETED', title: '2. Parameters & Return', subtitle: '', xp: '+20 XP' },
  {
    id: 3,
    tag: 'CURRENT LESSON',
    title: '3. List Filtering & Modulo',
    subtitle: 'Interact with code editor',
    xp: '+25 XP',
  },
  {
    id: 4,
    tag: 'LOCKED',
    title: '4. Dictionaries & Keys',
    subtitle: '',
    xp: '+25 XP',
  },
  {
    id: 5,
    tag: 'UNIT CHALLENGE',
    title: '5. Unit 3 Mastery Quiz',
    subtitle: '',
    xp: '+50 XP',
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [userName, setUserName] = useState('Muhammad Ixtiyoriv');
  const [userXP, setUserXP] = useState(() => Number(localStorage.getItem('userXP') || 2450));
  const [unlockedLesson, setUnlockedLesson] = useState(() =>
    Number(localStorage.getItem('unlockedLesson') || 3)
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser?.displayName) {
        setUserName(currentUser.displayName);
      } else if (currentUser?.email) {
        setUserName(currentUser.email.split('@')[0]);
      }
    });

    const syncStats = () => {
      setUserXP(Number(localStorage.getItem('userXP') || 2450));
      setUnlockedLesson(Number(localStorage.getItem('unlockedLesson') || 3));
    };

    window.addEventListener('focus', syncStats);
    return () => {
      unsubscribe();
      window.removeEventListener('focus', syncStats);
    };
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (_) {
      // local state cleanup still proceeds
    }
    navigate('/signin');
  };

  const leagueUsers = [
    { name: 'Maya Kim', xp: 2640, isMe: false },
    { name: 'Devon Jones', xp: 2510, isMe: false },
    { name: userName, xp: userXP, isMe: true },
    { name: 'Sofia Rossi', xp: 2190, isMe: false },
  ].sort((a, b) => b.xp - a.xp);

  const nextLessonId = Math.min(unlockedLesson, 5);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* O'zingizning alohida Sidebar komponentingiz */}
      <Sidebar
        user={user}
        profile={{ name: userName, xp: userXP }}
        onLogout={handleSignOut}
      />

      {/* Markaziy qism */}
      <main className="flex-1 p-8 max-w-4xl">
        <div className="flex items-center justify-between mb-6 gap-4">
          <h1 className="text-2xl font-bold text-slate-900">
            Python Fundamentals &amp; Data Structures
          </h1>
          <div className="flex items-center gap-3 shrink-0">
            <span className="px-3 py-1 rounded-full bg-slate-200 text-slate-700 text-xs font-semibold transition-colors duration-200 hover:bg-slate-300">
              Python
            </span>
            <button
              onClick={() => navigate(`/lesson/${nextLessonId}`)}
              className="px-4 py-2 rounded-xl bg-lime-600 text-white text-sm font-semibold shadow-xs transition-all duration-200 hover:bg-lime-700 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.98] cursor-pointer"
            >
              Continue Lesson
            </button>
          </div>
        </div>

        {/* Hero banner */}
        <div className="rounded-2xl bg-lime-500 text-white p-6 mb-8 shadow-sm transition-all duration-300 hover:bg-lime-600 hover:shadow-lg hover:-translate-y-0.5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-xs uppercase tracking-wider opacity-90">
                UNIT 3 · 12 OF 18 LESSONS COMPLETE
              </div>
              <div className="text-2xl font-bold mt-1">Functions, Lists &amp; Comprehensions</div>
              <div className="text-sm opacity-95 mt-1">
                Master reusable Python functions and filter data cleanly.
              </div>
            </div>
            <div className="text-3xl font-extrabold">68%</div>
          </div>
          <div className="w-full h-2.5 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: '68%' }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900">Your Learning Path</h2>
          <span className="text-xs text-slate-500">5 lessons in Unit 3</span>
        </div>

        <div className="space-y-3">
          {LESSONS.map((lesson) => {
            const isUnlocked = lesson.id >= 3 && lesson.id <= unlockedLesson;
            const isCompleted = lesson.id < unlockedLesson;

            return (
              <div
                key={lesson.id}
                onClick={isUnlocked ? () => navigate(`/lesson/${lesson.id}`) : undefined}
                className={`group rounded-2xl bg-white p-5 border flex items-center justify-between transition-all duration-200 ${
                  lesson.id === unlockedLesson
                    ? 'border-lime-500 ring-1 ring-lime-500 shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:bg-lime-50/30 cursor-pointer'
                    : isUnlocked
                      ? 'border-slate-200 hover:border-lime-400 hover:shadow-md hover:-translate-y-0.5 cursor-pointer'
                      : 'border-slate-200 opacity-85 hover:opacity-100 hover:bg-slate-50/70'
                }`}
              >
                <div>
                  <div className="text-[11px] font-bold tracking-wider text-slate-400 uppercase group-hover:text-lime-700 transition-colors duration-200">
                    {isCompleted && lesson.id >= 3 ? 'COMPLETED' : lesson.tag}
                  </div>
                  <div className="text-base font-bold text-slate-900 mt-0.5 group-hover:translate-x-0.5 transition-transform duration-200">
                    {lesson.title}
                  </div>
                  {lesson.subtitle && (
                    <div className="text-xs text-slate-500 mt-0.5">{lesson.subtitle}</div>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-xs font-semibold text-slate-500 group-hover:text-slate-700 transition-colors">
                    {lesson.xp}
                  </span>
                  {isUnlocked && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/lesson/${lesson.id}`);
                      }}
                      className="px-4 py-1.5 rounded-xl bg-lime-600 text-white text-sm font-semibold transition-all duration-200 hover:bg-lime-700 hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      Start
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* O'ng panel */}
      <aside className="w-80 p-6 space-y-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 transition-all duration-200 hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5">
          <div className="text-sm font-bold text-slate-900">14 Day Streak</div>
          <div className="text-xs text-slate-500 mt-0.5">You coded every day this week!</div>
          <div className="grid grid-cols-7 gap-1.5 mt-4">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <div
                key={`${d}-${i}`}
                title={d}
                className="h-7 rounded-full bg-lime-500 text-white text-xs font-bold flex items-center justify-center transition-transform duration-200 hover:scale-115 hover:bg-lime-600 cursor-default"
              >
                ✓
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 transition-all duration-200 hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5">
          <div className="text-sm font-bold text-slate-900">Daily Goal</div>
          <div className="text-xs text-slate-500 mt-1">35 / 50 XP earned today</div>
          <div className="w-full h-2 bg-slate-200 rounded-full mt-3 overflow-hidden">
            <div
              className="h-full bg-lime-500 rounded-full transition-all duration-300"
              style={{ width: '70%' }}
            />
          </div>
          <div className="text-[11px] text-slate-400 mt-2">
            Complete 1 more lesson to hit your 50 XP target.
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 transition-all duration-200 hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-bold text-slate-900">Gold League</div>
            <span className="text-xs font-semibold text-lime-600">Top 3 advance</span>
          </div>
          <div className="space-y-1.5">
            {leagueUsers.map((person, idx) => (
              <div
                key={person.name}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-all duration-200 hover:translate-x-1 ${
                  person.isMe
                    ? 'bg-lime-100 font-bold text-slate-900 hover:bg-lime-200/80'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="truncate">
                  {idx + 1}. {person.name}
                </span>
                <span className="ml-2 whitespace-nowrap">{person.xp.toLocaleString()} XP</span>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Dashboard;
