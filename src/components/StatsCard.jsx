import {
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
} from "lucide-react";

export default function StatsCard({
  title,
  value,
  color,
}) {

  const getIcon = () => {

    if (title === "Total Saldo") {
      return <Wallet size={32} />;
    }

    if (title === "Pemasukan") {
      return (
        <ArrowDownCircle size={32} />
      );
    }

    return (
      <ArrowUpCircle size={32} />
    );
  };

  return (
    <div
      className={`
        bg-gradient-to-br ${color}
        p-6
        rounded-3xl
        shadow-2xl
        hover:scale-105
        hover:-translate-y-1
        transition-all
        duration-300
        border border-white/10
        cursor-pointer
      `}
    >

      <div className="flex justify-between items-center">

        <div>
          <p className="text-sm opacity-80">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-3">
            {value}
          </h2>
        </div>

        <div className="bg-white/10 p-3 rounded-2xl">
          {getIcon()}
        </div>

      </div>

    </div>
  );
}