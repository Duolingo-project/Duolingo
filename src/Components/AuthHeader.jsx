import React from "react";
import { Link } from "react-router-dom";
import { Terminal } from "lucide-react";

export default function AuthHeader() {
  return (
    <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-[#58cc02] flex items-center justify-center text-white shadow-sm">
          <Terminal size={18} strokeWidth={2.5} />
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-900">
          CodeLeap
        </span>
      </Link>

      <Link
        to="/"
        className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
      >
        Back to Home
      </Link>
    </header>
  );
}
