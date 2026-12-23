import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../Firebase/Firebase";

// Email/parol bilan kirish (json-server, db.json) Firebase sessiyasini yaratmaydi,
// faqat localStorage'ga "user" yozadi — shuni ham kirgan deb hisoblaymiz.
const hasLocalUser = () => {
  try {
    return Boolean(JSON.parse(localStorage.getItem("user") || "null"));
  } catch {
    return false;
  }
};

export default function PrivateRoute({ children }) {
  const [localUser] = useState(hasLocalUser);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!localUser);

  useEffect(() => {
    if (localUser) return;
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [localUser]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-8 h-8 border-4 border-[#357a00] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return localUser || user ? children : <Navigate to="/signin" replace />;
}
