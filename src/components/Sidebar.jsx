"use client";

import { Crown } from "lucide-react";

export default function Sidebar({
  activeMenu,
  setActiveMenu,
}) {

  return (

<div className="w-20 md:w-64 min-h-screen bg-white/5 backdrop-blur-xl border-r border-white/10 p-5 flex flex-col">
      <h1 className="text-2xl font-bold text-violet-400 mb-10 hidden md:block">
        FinWise
      </h1>

<div className="space-y-3 flex flex-col h-full">

     <div
  onClick={() =>
    setActiveMenu("Dashboard")
  }
  className={
    activeMenu === "Dashboard"
      ? "bg-gradient-to-r from-violet-600 to-purple-500 shadow-[0_0_25px_rgba(139,92,246,0.6)] p-4 rounded-2xl cursor-pointer transition"
      : "p-4 rounded-2xl cursor-pointer hover:bg-white/10 transition"
  }
>
  Dashboard
</div>

        <div
  onClick={() =>
    setActiveMenu("Transaksi")
  }
  className={
    activeMenu === "Transaksi"
      ? "bg-gradient-to-r from-violet-600 to-purple-500 shadow-[0_0_25px_rgba(139,92,246,0.6)] p-4 rounded-2xl cursor-pointer transition"
      : "p-4 rounded-2xl cursor-pointer hover:bg-white/10 transition"
  }
>
  Transaksi
</div>

        <div
  onClick={() =>
    setActiveMenu("Budget")
  }
  className={
    activeMenu === "Budget"
      ? "bg-gradient-to-r from-violet-600 to-purple-500 shadow-[0_0_25px_rgba(139,92,246,0.6)] p-4 rounded-2xl cursor-pointer transition"
      : "p-4 rounded-2xl cursor-pointer hover:bg-white/10 transition"
  }
>
  Budget
</div>

        <div
  onClick={() =>
    setActiveMenu("Laporan")
  }
  className={
    activeMenu === "Laporan"
      ? "bg-gradient-to-r from-violet-600 to-purple-500 shadow-[0_0_25px_rgba(139,92,246,0.6)] p-4 rounded-2xl cursor-pointer transition"
      : "p-4 rounded-2xl cursor-pointer hover:bg-white/10 transition"
  }
>
  Laporan
</div>

        <div className="mt-auto bg-white/5 border border-white/10 rounded-3xl p-4 backdrop-blur-xl">

  <div className="flex items-center gap-3">

    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-xl font-bold">

      U

    </div>

    <div>

      <h3 className="font-semibold">
        User FinWise
      </h3>

      <p className="text-slate-400 text-sm">
        Premium Member
      </p>

    </div>

  </div>

  <div className="mt-4 bg-violet-500/20 rounded-2xl p-3 flex items-center gap-3">

    <Crown
      size={20}
      className="text-yellow-400"
    />

    <div>

      <p className="text-sm font-semibold">
        Financial Pro
      </p>

      <p className="text-xs text-slate-400">
        Smart budgeting active
      </p>

    </div>

  </div>

</div>

      </div>
    </div>
  );
}