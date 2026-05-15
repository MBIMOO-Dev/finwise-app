export default function FinancialScore({
  totalIncome,
  totalExpense,
}) {

  const score =
    totalIncome === 0
      ? 0
      : Math.max(
          0,
          Math.min(
            100,
            Math.round(
              ((totalIncome -
                totalExpense) /
                totalIncome) *
                100
            )
          )
        );

  return (
    <div className="bg-gradient-to-br from-violet-600 to-violet-900 p-6 rounded-3xl shadow-xl hover:scale-[1.01] transition-all duration-300">

      <h2 className="text-xl font-semibold">
        Financial Score
      </h2>

      <div className="mt-8 flex flex-col items-center justify-center">

        <div className="w-40 h-40 rounded-full border-8 border-white flex items-center justify-center">

          <h1 className="text-5xl font-bold">
            {score}
          </h1>

        </div>

        <p className="mt-5 text-lg opacity-90">

          {
            score >= 70
              ? "Keuangan sehat 🔥"
              : "Perlu mengurangi pengeluaran."
          }

        </p>

      </div>

    </div>
  );
}