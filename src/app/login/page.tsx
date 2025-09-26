"use client";

import { useState } from "react";
import { signIn, signOut } from "next-auth/react";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    setLoading(true);
    try {
      await signIn("google", { callbackUrl: "/classroom" });
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut({ callbackUrl: "/" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[70vh] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white/5 border border-white/10 rounded-xl p-8 shadow-lg">
        <h1 className="text-2xl font-semibold mb-2">Welcome</h1>
        <p className="text-sm text-gray-500 mb-6">
          Sign in with Google to access your Google Classroom courses.
        </p>
        <div className="flex gap-3">
          <button
            onClick={handleSignIn}
            disabled={loading}
            className="flex-1 rounded-md bg-blue-600 hover:bg-blue-700 text-white py-2.5 text-sm font-medium disabled:opacity-60"
          >
            {loading ? "Working..." : "Sign in with Google"}
          </button>
          <button
            onClick={handleSignOut}
            disabled={loading}
            className="flex-1 rounded-md border border-gray-300 hover:bg-gray-50 text-gray-800 py-2.5 text-sm font-medium disabled:opacity-60 bg-white"
          >
            Sign out
          </button>
        </div>
      </div>
    </main>
  );
}
