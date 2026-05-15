"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function ExpenseChart() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "Mei"],
    datasets: [
      {
        label: "Pengeluaran",
        data: [2000000, 3000000, 2500000, 4100000, 3200000],
        borderColor: "#8b5cf6",
        backgroundColor: "#8b5cf6",
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-3xl hover:scale-[1.01] transition-all duration-300 border border-slate-800">
      <h2 className="text-xl font-semibold mb-5">
        Grafik Pengeluaran
      </h2>

      <Line data={data} />
    </div>
  );
}