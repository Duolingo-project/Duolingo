import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { auth, googleProvider, githubProvider } from "../Firebase/Firebase";
import AuthHeader from "../Components/AuthHeader";
import Footer from "../Components/Footer";
import SignInFooter from "../Components/SignInFooter";

export default function SignIn() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailSignIn = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/users");
      if (!res.ok) {
        throw new Error("Server xatosi");
      }

      const users = await res.json();
      const cleanEmail = email.trim().toLowerCase();

      const foundUser = users.find(
        (u) =>
          (u.email || "").trim().toLowerCase() === cleanEmail &&
          u.password === password
      );

      if (!foundUser) {
        setError("Email yoki parol noto‘g‘ri! Iltimos, qaytadan urinib ko‘ring.");
        return;
      }

      localStorage.setItem("user", JSON.stringify(foundUser));
      navigate("/dashboard");
    } catch (err) {
      setError("Server bilan bog‘lanishda xato (json-server ishlayaptimi?).");
    } finally {
      setLoading(false);
    }
  };

  const handleProviderSignIn = async (provider) => {
    setError("");
    setLoading(true);

    try {
      const result = await signInWithPopup(auth, provider);
      const userData = {
        id: result.user.uid,
        email: result.user.email || "",
        name: result.user.displayName || "Developer",
      };
      localStorage.setItem("user", JSON.stringify(userData));
      navigate("/dashboard");
    } catch (err) {
      setError("Ijtimoiy tarmoq orqali kirishda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50">
      <AuthHeader />

      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-slate-900">
              Welcome back, developer
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Sign in to continue your coding streak.
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleEmailSignIn} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Email address
              </label>
              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="kamola.yusupova@codeleap.dev"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#58cc02]/40 focus:border-[#58cc02]"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-slate-700"
                >
                  Password
                </label>
                <Link
                  to="/signin"
                  className="text-xs font-medium text-slate-500 hover:text-slate-800"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#58cc02]/40 focus:border-[#58cc02]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-[#357a00] hover:bg-[#2d6800] disabled:opacity-60 text-white font-semibold text-sm transition cursor-pointer"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs uppercase tracking-wider text-slate-400">
              or continue with
            </span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled={loading}
              onClick={() => handleProviderSignIn(githubProvider)}
              className="py-2.5 px-4 rounded-xl border border-slate-300 hover:bg-slate-50 text-sm font-medium text-slate-800 transition cursor-pointer"
            >
              GitHub
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => handleProviderSignIn(googleProvider)}
              className="py-2.5 px-4 rounded-xl border border-slate-300 hover:bg-slate-50 text-sm font-medium text-slate-800 transition cursor-pointer"
            >
              Google
            </button>
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            New to CodeLeap?{" "}
            <Link
              to="/signup"
              className="font-semibold text-[#357a00] hover:underline"
            >
              Create a free account
            </Link>
          </p>
        </div>
      </main>

      <SignInFooter/>
    </div>
  );
}
