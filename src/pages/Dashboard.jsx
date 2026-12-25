import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../Firebase/Firebase';
import Sidebar from '../Components/Saidebar';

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
    } catch (error) {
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
