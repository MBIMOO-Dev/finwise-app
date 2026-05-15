"use client";

import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">

      <div className="w-full max-w-md bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-violet-500">
            FinWise
          </h1>

          <p className="text-slate-400 mt-2">
            Create your account
          </p>
        </div>

        <div className="space-y-5">

          <input
            type="text"
            placeholder="Nama Lengkap"
            className="w-full p-4 rounded-2xl bg-slate-800 text-white outline-none"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-4 rounded-2xl bg-slate-800 text-white outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-4 rounded-2xl bg-slate-800 text-white outline-none"
          />

          <button
            className="w-full bg-gradient-to-r from-violet-600 to-purple-500
shadow-[0_0_25px_rgba(139,92,246,0.6)] hover:bg-violet-700 transition p-4 rounded-2xl font-semibold"
          >
            Register
          </button>

        </div>

        <p className="text-center text-slate-400 mt-6">
          Sudah punya akun?{" "}

          <Link
            href="/login"
            className="text-violet-400"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}