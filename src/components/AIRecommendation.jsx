export default function AIRecommendation({
  totalExpense,
  totalIncome,
}) {

  const saving =
    totalIncome - totalExpense;

  return (
    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-3xl border border-white/10 hover:scale-[1.01] transition-all duration-300">

      <h2 className="text-xl font-semibold mb-5">
        AI Recommendation
      </h2>

      <div className="space-y-4">

        <div className="bg-white/5 p-4 rounded-2xl">
          Total tabungan kamu:
          <span className="text-violet-400 font-bold">
            {" "}
            Rp {saving.toLocaleString("id-ID")}
          </span>
        </div>

        <div className="bg-white/5 p-4 rounded-2xl">
          {
            totalExpense > totalIncome
              ? "Pengeluaran terlalu tinggi."
              : "Keuangan masih sehat."
          }
        </div>

        <div className="bg-white/5 p-4 rounded-2xl">
          Coba sisihkan minimal 20% pemasukan untuk investasi.
        </div>

      </div>
    </div>
  );
}