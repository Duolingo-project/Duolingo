import { Link, useLocation } from "react-router-dom";

export default function Sidebar({ user, profile, onLogout }) {
  const { pathname } = useLocation();
  const displayName =
    profile?.name ||
    user?.name ||
    (user?.email ? user.email.split("@")[0] : "Alex Rivera");
  const initials = displayName.slice(0, 2).toUpperCase();
  const xp = profile?.xp ?? user?.xp ?? 2450;

  const navClass = (to) =>
    pathname === to
      ? "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold bg-lime-100 text-lime-900"
      : "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100";

  return (
    <aside className="w-60 shrink-0 bg-white border-r border-slate-200 p-4 flex flex-col justify-between min-h-screen">
      <div>
        <Link to="/dashboard" className="flex items-center gap-2 px-2 mb-6">
          <span className="w-8 h-8 rounded-md bg-lime-500 text-white font-bold flex items-center justify-center">
            &gt;_
          </span>
          <span className="font-bold text-lg text-slate-900">CodeLeap</span>
        </Link>

        <nav className="space-y-1">
          <Link to="/dashboard" className={navClass("/dashboard")}>
            Learn
          </Link>
          <Link to="/leaderboard" className={navClass("/leaderboard")}>
            Leaderboard
          </Link>
          <Link to="/profile" className={navClass("/profile")}>
            Profile
          </Link>
          <Link to="/courses" className={navClass("/courses")}>
            All Courses
          </Link>
           <Link to="/game" className={navClass("/game")}>
            Game
          </Link>
           <Link to="/settings" className={navClass("/settings")}>
            Settings
          </Link>
        </nav>
      </div>

      <div className="border-t border-slate-200 pt-4">
        <div className="flex items-center gap-2.5 mb-3">
          <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">
              {displayName}
            </p>
            <p className="text-xs text-slate-500">Lvl 12 · {xp} XP</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="w-full py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}