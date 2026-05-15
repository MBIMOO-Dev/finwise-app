"use client";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

export default function FinancePieChart({
  transactions,
}) {

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce(
      (acc, item) =>
        acc + Number(item.amount),
      0
    );

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce(
      (acc, item) =>
        acc + Number(item.amount),
      0
    );

  const data = {
    labels: ["Pemasukan", "Pengeluaran"],
    datasets: [
      {
        data: [income, expense],
        backgroundColor: [
          "#22c55e",
          "#ef4444",
        ],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-3xl hover:scale-[1.01] transition-all duration-300 border border-slate-800">
      <h2 className="text-xl font-semibold mb-5">
        Financial Overview
      </h2>

      <div className="max-w-sm mx-auto">
        <Pie data={data} />
      </div>
    </div>
  );
}