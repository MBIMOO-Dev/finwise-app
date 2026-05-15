"use client";

import { useState } from "react";

export default function AddTransactionModal({
  open,
  onClose,
  onAdd,
}) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
const [category, setCategory] =
  useState("Makanan");

  if (!open) return null;

  const handleSubmit = () => {
    if (!title || !amount) return;

   onAdd({
  title,
  amount,
  type,
  category,
  date: new Date().toLocaleDateString(
    "id-ID"
  ),
});

    setTitle("");
    setAmount("");

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-slate-900 p-6 rounded-3xl w-full max-w-md border border-slate-800">
        <h2 className="text-2xl font-bold mb-5">
          Tambah Transaksi
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Nama transaksi"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="w-full p-4 rounded-xl bg-slate-800 outline-none"
          />

          <input
            type="number"
            placeholder="Jumlah"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
            className="w-full p-4 rounded-xl bg-slate-800 outline-none"
          />

          <select
  value={type}
  onChange={(e) => setType(e.target.value)}
  className="w-full p-4 rounded-xl bg-slate-800 outline-none"
>
  <option value="income">
    Pemasukan
  </option>

  <option value="expense">
    Pengeluaran
  </option>
</select>

<select
  value={category}
  onChange={(e) =>
    setCategory(e.target.value)
  }
  className="w-full p-4 rounded-xl bg-slate-800 outline-none"
>
  <option>Makanan</option>
  <option>Transport</option>
  <option>Hiburan</option>
  <option>Gaji</option>
  <option>Lainnya</option>
</select>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 bg-slate-700 p-4 rounded-xl"
            >
              Batal
            </button>

            <button
              onClick={handleSubmit}
              className="flex-1 bg-gradient-to-r from-violet-600 to-purple-500
shadow-[0_0_25px_rgba(139,92,246,0.6)] p-4 rounded-xl"
            >
              Simpan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}