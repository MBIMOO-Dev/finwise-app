"use client";

import { useState } from "react";

export default function BudgetProgress({
  totalExpense,
}) {

  const [budget, setBudget] =
    useState(5000000);

  const percentage =
    Math.min(
      (totalExpense / budget) * 100,
      100
    );

  return (
    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-3xl border border-white/10 hover:scale-[1.01] transition-all duration-300">

      <div className="flex justify-between items-center mb-5">

        <h2 className="text-xl font-semibold">
          Budget Tracker
        </h2>

        <input
          type="number"
          value={budget}
          onChange={(e) =>
            setBudget(Number(e.target.value))
          }
          className="bg-white/10 px-4 py-2 rounded-xl w-40 outline-none"
        />

      </div>

      <div className="w-full bg-white/10 h-5 rounded-full overflow-hidden">

        <div
          style={{
            width: `${percentage}%`,
          }}
          className={
            percentage >= 80
              ? "bg-red-500 h-full transition-all duration-500"
              : "bg-violet-500 h-full transition-all duration-500"
          }
        />

      </div>

      <div className="flex justify-between mt-4 text-sm">

        <span>
          Pengeluaran:
          {" "}
          Rp{" "}
         {(totalExpense ?? 0).toLocaleString("id-ID")}
        </span>

        <span>
          Budget:
          {" "}
          Rp{" "}
          {budget.toLocaleString(
            "id-ID"
          )}
        </span>

      </div>

      <div className="mt-5">

        {
          percentage >= 80 ? (
            <div className="bg-red-500/20 text-red-300 p-3 rounded-2xl">
              Budget hampir habis ⚠️
            </div>
          ) : (
            <div className="bg-green-500/20 text-green-300 p-3 rounded-2xl">
              Budget masih aman ✅
            </div>
          )
        }

      </div>

    </div>
  );
}