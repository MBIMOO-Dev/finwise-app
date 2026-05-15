"use client";

import {
  TrendingUp,
  TrendingDown,
  Wallet,
} from "lucide-react";

export default function QuickInsights({
  totalBalance,
  totalIncome,
  totalExpense,
}) {

  return (

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-5 hover:bg-white/10 transition">

        <div className="flex justify-between items-center">

          <div>

            <p className="text-slate-400 text-sm">
              Total Saldo
            </p>

            <h2 className="text-2xl font-bold mt-2">
              Rp{" "}
              {totalBalance.toLocaleString(
                "id-ID"
              )}
            </h2>

          </div>

          <div className="bg-violet-500/20 p-4 rounded-2xl">
            <Wallet size={24} />
          </div>

        </div>

      </div>

      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-5 hover:bg-white/10 transition">

        <div className="flex justify-between items-center">

          <div>

            <p className="text-slate-400 text-sm">
              Pemasukan
            </p>

            <h2 className="text-2xl font-bold text-green-400 mt-2">
              Rp{" "}
              {totalIncome.toLocaleString(
                "id-ID"
              )}
            </h2>

          </div>

          <div className="bg-green-500/20 p-4 rounded-2xl">
            <TrendingUp size={24} />
          </div>

        </div>

      </div>

      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-5 hover:bg-white/10 transition">

        <div className="flex justify-between items-center">

          <div>

            <p className="text-slate-400 text-sm">
              Pengeluaran
            </p>

            <h2 className="text-2xl font-bold text-red-400 mt-2">
              Rp{" "}
              {totalExpense.toLocaleString(
                "id-ID"
              )}
            </h2>

          </div>

          <div className="bg-red-500/20 p-4 rounded-2xl">
            <TrendingDown size={24} />
          </div>

        </div>

      </div>

    </div>

  );
}