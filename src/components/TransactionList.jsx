import {
  Utensils,
  Car,
  Gamepad2,
  Wallet,
  Trash2,
} from "lucide-react";

export default function TransactionList({
  transactions,
  deleteTransaction,
}) {

  const getIcon = (category) => {

    if (category === "Makanan") {
      return <Utensils size={20} />;
    }

    if (category === "Transport") {
      return <Car size={20} />;
    }

    if (category === "Hiburan") {
      return <Gamepad2 size={20} />;
    }

    return <Wallet size={20} />;
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-3xl border border-white/10 hover:scale-[1.01] transition-all duration-300">

      <h2 className="text-xl font-semibold mb-5">
        Transaksi Terbaru
      </h2>

      <div className="space-y-4">

        {transactions.length === 0 && (

  <div className="bg-white/5 border border-white/10 rounded-3xl p-10 flex flex-col items-center justify-center text-center">

    <div className="bg-violet-500/20 p-5 rounded-3xl mb-5">
      <Wallet size={40} />
    </div>

    <h3 className="text-2xl font-bold mb-2">
      Belum Ada Transaksi
    </h3>

    <p className="text-slate-400 max-w-sm">
      Tambahkan pemasukan atau pengeluaran
      pertama kamu untuk mulai melihat
      analytics keuangan.
    </p>

  </div>

)}

        {transactions.map((item, index) => (

          <div
            key={index}
            className="bg-white/5 p-4 rounded-2xl flex justify-between items-center hover:bg-white/10 transition"
          >

            <div className="flex items-center gap-4">

              <div className="bg-gradient-to-r from-violet-600 to-purple-500
shadow-[0_0_25px_rgba(139,92,246,0.6)]/20 p-3 rounded-2xl">
                {getIcon(item.category)}
              </div>

              <div>

                <h3 className="font-semibold">
                  {item.title}
                </h3>

                <div className="flex gap-2 items-center mt-1">

                  <span className="text-xs bg-white/10 px-2 py-1 rounded-lg">
                    {item.category}
                  </span>

                  <span className="text-xs text-slate-400">
                    {item.date}
                  </span>

                </div>

              </div>

            </div>

            <div className="flex items-center gap-4">

              <div className="text-right">

                <span
                  className={
                    item.type === "income"
                      ? "text-green-400 font-bold"
                      : "text-red-400 font-bold"
                  }
                >
                  {item.type === "income"
                    ? "+"
                    : "-"}

                  Rp{" "}
                  {Number(
                    item.amount
                  ).toLocaleString("id-ID")}
                </span>

                <p className="text-xs text-slate-400 mt-1">
                  {
                    item.type === "income"
                      ? "Pemasukan"
                      : "Pengeluaran"
                  }
                </p>

              </div>

              <button
                onClick={() =>
                  deleteTransaction(index)
                }
                className="bg-red-500/20 hover:bg-red-500 p-2 rounded-xl transition"
              >
                <Trash2 size={18} />
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}