"use client";

import {
  Pie
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

export default function CategoryPieChart({
  transactions,
}) {

  const categoryTotals = transactions.reduce(
    (acc, item) => {

      if (item.type === "expense") {
        acc[item.category] =
          (acc[item.category] || 0) +
          Number(item.amount);
      }

      return acc;
    },
    {}
  );

  const data = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        data: Object.values(categoryTotals),
        backgroundColor: [
          "#7c3aed",
          "#ef4444",
          "#f59e0b",
          "#10b981",
          "#3b82f6",
        ],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-3xl border border-white/10">

      <h2 className="text-xl font-semibold mb-5">
        Pengeluaran per Kategori
      </h2>

      <Pie data={data} />

    </div>
  );
}