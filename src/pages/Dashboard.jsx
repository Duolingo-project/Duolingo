import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../Firebase/Firebase';
import Sidebar from '../Components/Saidebar';

const LESSONS = [
  { id: 1, title: '1. Defining Functions', subtitle: 'Write & call reusable functions', xp: '+15 XP' },
  { id: 2, title: '2. Parameters & Return', subtitle: 'Arguments, defaults & return values', xp: '+20 XP' },
  {
    id: 3,
    title: '3. List Filtering & Modulo',
    subtitle: 'Interact with code editor',
    xp: '+25 XP',
  },
  {
    id: 4,
    title: '4. Dictionaries & Keys',
    subtitle: 'Safe access, loops & updates',
    xp: '+25 XP',
  },
  {
    id: 5,
    title: '5. Unit 3 Mastery Quiz',
    subtitle: 'Comprehensions, lambda & slicing',
    xp: '+50 XP',
  },
];

const DEFAULT_XP = 0;
const DEFAULT_UNLOCKED = 1;

const getUserKey = (base, uid) => (uid ? `${base}_${uid}` : `${base}_default`);

const resolveProviderName = (currentUser) => {
  if (!currentUser) return null;

  const ghProvider = currentUser.providerData?.find(
    (p) => p.providerId === 'github.com'
  );
  const ghLogin =
    currentUser.reloadUserInfo?.screenName ||
    ghProvider?.displayName ||
    null;

  if (ghProvider && ghLogin) {
    return ghLogin;
  }

  if (currentUser.displayName) {
    return currentUser.displayName;
  }

  const providerWithName = currentUser.providerData?.find((p) => p.displayName);
  if (providerWithName?.displayName) {
    return providerWithName.displayName;
  }

  if (currentUser.email) {
    return currentUser.email.split('@')[0];
  }

  return null;
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => auth.currentUser);
  const [userId, setUserId] = useState(
    () => auth.currentUser?.uid || localStorage.getItem('lastAuthUid') || null
  );
  const [userName, setUserName] = useState(() => {
    const immediate = resolveProviderName(auth.currentUser);
    if (immediate) return immediate;
    return localStorage.getItem('lastAuthName') || 'Muhammad Ixtiyoriv';
  });
  const [userXP, setUserXP] = useState(DEFAULT_XP);
  const [unlockedLesson, setUnlockedLesson] = useState(DEFAULT_UNLOCKED);
  const [completedLessons, setCompletedLessons] = useState([]);

  const loadUserStats = (uid) => {
    const xpKey = getUserKey('userXP', uid);
    const unlockedKey = getUserKey('unlockedLesson', uid);
    const completedKey = getUserKey('completedLessons', uid);

    const savedXp = localStorage.getItem(xpKey);
    const savedUnlocked = localStorage.getItem(unlockedKey);
    const savedCompleted = localStorage.getItem(completedKey);

    setUserXP(savedXp !== null ? Number(savedXp) : DEFAULT_XP);
    setUnlockedLesson(savedUnlocked !== null ? Number(savedUnlocked) : DEFAULT_UNLOCKED);

    try {
      const parsed = savedCompleted ? JSON.parse(savedCompleted) : [];
      setCompletedLessons(Array.isArray(parsed) ? parsed : []);
    } catch (_) {
      setCompletedLessons([]);
    }
  };

  useEffect(() => {
    const initialUid = auth.currentUser?.uid || localStorage.getItem('lastAuthUid') || null;
    loadUserStats(initialUid);

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        const resolvedName =
          resolveProviderName(currentUser) ||
          localStorage.getItem(`lastAuthName_${currentUser.uid}`) ||
          localStorage.getItem('lastAuthName') ||
          'Muhammad Ixtiyoriv';

        setUserId(currentUser.uid);
        setUserName(resolvedName);
        localStorage.setItem('lastAuthUid', currentUser.uid);
        localStorage.setItem('lastAuthName', resolvedName);
        localStorage.setItem(`lastAuthName_${currentUser.uid}`, resolvedName);
        loadUserStats(currentUser.uid);
      } else {
        const cachedUid = localStorage.getItem('lastAuthUid');
        const cachedName =
          (cachedUid && localStorage.getItem(`lastAuthName_${cachedUid}`)) ||
          localStorage.getItem('lastAuthName');

        if (cachedUid && cachedName) {
          setUserId(cachedUid);
          setUserName(cachedName);
          loadUserStats(cachedUid);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const syncStats = () => loadUserStats(userId);
    window.addEventListener('focus', syncStats);
    return () => window.removeEventListener('focus', syncStats);
  }, [userId]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      // local state cleanup still proceeds
    }
    localStorage.removeItem('lastAuthUid');
    localStorage.removeItem('lastAuthName');
    navigate('/signin');
  };

  const leagueUsers = [
    { name: 'Maya Kim', xp: 2640, isMe: false },
    { name: 'Devon Jones', xp: 2510, isMe: false },
    { name: userName, xp: userXP, isMe: true },
    { name: 'Sofia Rossi', xp: 2190, isMe: false },
  ].sort((a, b) => b.xp - a.xp);

  const nextLessonId = Math.min(unlockedLesson, LESSONS.length);
  const progressPercent = Math.round((completedLessons.length / LESSONS.length) * 100);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar
        user={user}
        profile={{ name: userName, xp: userXP }}
        onLogout={handleSignOut}
      />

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

        <div className="rounded-2xl bg-lime-500 text-white p-6 mb-8 shadow-sm transition-all duration-300 hover:bg-lime-600 hover:shadow-lg hover:-translate-y-0.5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-xs uppercase tracking-wider opacity-90">
                UNIT 3 · {completedLessons.length} OF {LESSONS.length} LESSONS COMPLETE
              </div>
              <div className="text-2xl font-bold mt-1">Functions, Lists &amp; Comprehensions</div>
              <div className="text-sm opacity-95 mt-1">
                Master reusable Python functions and filter data cleanly.
              </div>
            </div>
            <div className="text-3xl font-extrabold">{progressPercent}%</div>
          </div>
          <div className="w-full h-2.5 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900">Your Learning Path</h2>
          <span className="text-xs text-slate-500">{LESSONS.length} lessons in Unit 3</span>
        </div>

        <div className="space-y-3">
          {LESSONS.map((lesson) => {
            const isCompleted = completedLessons.includes(lesson.id);
            const isUnlocked = lesson.id <= unlockedLesson;
            const isCurrent = !isCompleted && lesson.id === unlockedLesson;

            const tagText = isCompleted
              ? 'COMPLETED'
              : isCurrent
                ? 'CURRENT LESSON'
                : 'LOCKED';

            return (
              <div
                key={lesson.id}
                onClick={isUnlocked ? () => navigate(`/lesson/${lesson.id}`) : undefined}
                className={`group rounded-2xl bg-white p-5 border flex items-center justify-between transition-all duration-200 ${
                  isCurrent
                    ? 'border-lime-500 ring-1 ring-lime-500 shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:bg-lime-50/30 cursor-pointer'
                    : isUnlocked
                      ? 'border-slate-200 hover:border-lime-400 hover:shadow-md hover:-translate-y-0.5 cursor-pointer'
                      : 'border-slate-200 opacity-75'
                }`}
              >
                <div>
                  <div
                    className={`text-[11px] font-bold tracking-wider uppercase transition-colors duration-200 ${
                      isCompleted
                        ? 'text-emerald-600'
                        : isCurrent
                          ? 'text-lime-700'
                          : 'text-slate-400'
                    }`}
                  >
                    {tagText}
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
                  {isUnlocked ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/lesson/${lesson.id}`);
                      }}
                      className="px-4 py-1.5 rounded-xl bg-lime-600 text-white text-sm font-semibold transition-all duration-200 hover:bg-lime-700 hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      {isCompleted ? 'Retry' : 'Start'}
                    </button>
                  ) : (
                    <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-400 text-xs font-semibold">
                      Locked
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>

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
