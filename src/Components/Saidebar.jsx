
import { Link, useLocation } from "react-router-dom";

function Sidebar({ user, profile, onLogout }) {
  const { pathname } = useLocation();

  const displayName =
    profile?.name ||
    user?.name ||
    (user?.email ? user.email.split("@")[0] : "Alex Rivera");

  const initials = displayName.slice(0, 2).toUpperCase();
  const xp = profile?.xp ?? user?.xp ?? 2450;

  const navClass = (to) =>
    pathname === to
      ? "flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold bg-lime-100 text-lime-900 shadow-xs transition-all duration-200"
      : "group flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1 active:scale-[0.99]";

  return (
    <aside className="w-60 shrink-0 bg-white border-r border-slate-200 p-4 flex flex-col justify-between min-h-screen">

      <div>
        <Link
          to="/dashboard"
          className="group flex items-center gap-2 px-2 mb-6 transition-transform duration-200 hover:translate-x-0.5"
        >
          <span className="w-8 h-8 rounded-md bg-lime-500 text-white font-bold flex items-center justify-center transition-all duration-200 group-hover:bg-lime-600 group-hover:scale-105 group-hover:shadow-sm">
            &gt;_
          </span>
<<<<<<< HEAD:src/Components/Saidbar.jsx
          <span className="font-bold text-lg text-slate-900 group-hover:text-lime-700 transition-colors duration-200">
=======

          <span className="font-bold text-lg text-slate-900">
>>>>>>> 6db04eb769a17f8a851af1bfc25ebc5f69e6ddf5:src/Components/Saidebar.jsx
            CodeLeap
          </span>
        </Link>

        <nav className="space-y-1">
          <Link to="/dashboard" className={navClass("/dashboard")}>
            <span>Learn</span>
            {pathname !== "/dashboard" && (
              <span className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-lime-600 text-xs">
                →
              </span>
            )}
          </Link>

          <Link to="/leaderboard" className={navClass("/leaderboard")}>
            <span>Leaderboard</span>
            {pathname !== "/leaderboard" && (
              <span className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-lime-600 text-xs">
                →
              </span>
            )}
          </Link>

          <Link to="/profile" className={navClass("/profile")}>
            <span>Profile</span>
            {pathname !== "/profile" && (
              <span className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-lime-600 text-xs">
                →
              </span>
            )}
          </Link>

          <Link to="/courses" className={navClass("/courses")}>
            <span>All Courses</span>
            {pathname !== "/courses" && (
              <span className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-lime-600 text-xs">
                →
              </span>
            )}
          </Link>
<<<<<<< HEAD:src/Components/Saidbar.jsx
          <Link to="/game" className={navClass("/game")}>
            Game
          </Link>
          <Link to="/settings" className={navClass("/settings")}>
            <span>Settings</span>
            {pathname !== "/settings" && (
              <span className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-lime-600 text-xs">
                →
              </span>
            )}
=======

          <Link to="/settings" className={navClass("/settings")}>
            Settings
>>>>>>> 6db04eb769a17f8a851af1bfc25ebc5f69e6ddf5:src/Components/Saidebar.jsx
          </Link>
        </nav>
      </div>

      <div className="border-t border-slate-200 pt-4">
<<<<<<< HEAD:src/Components/Saidbar.jsx
        <div className="flex items-center gap-2.5 mb-3 p-1.5 -mx-1.5 rounded-lg transition-colors duration-200 hover:bg-slate-50">
          <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center transition-transform duration-200 hover:scale-105">
=======
        <div className="flex items-center gap-2.5 mb-3">

          <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">
>>>>>>> 6db04eb769a17f8a851af1bfc25ebc5f69e6ddf5:src/Components/Saidebar.jsx
            {initials}
          </div>

          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">
              {displayName}
            </p>

            <p className="text-xs text-slate-500">
              Lvl 12 · {xp} XP
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="w-full py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 transition-all duration-200 hover:bg-red-50 hover:border-red-300 hover:text-red-700 active:scale-[0.98] cursor-pointer"
        >
          Sign Out
        </button>
      </div>

    </aside>
  );
<<<<<<< HEAD:src/Components/Saidbar.jsx
};
=======
}

export default Sidebar;
>>>>>>> 6db04eb769a17f8a851af1bfc25ebc5f69e6ddf5:src/Components/Saidebar.jsx
