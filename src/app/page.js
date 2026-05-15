"use client";

import { useState } from "react";
import useTransactions from "@/hooks/useTransactions";
import AddTransactionModal from "@/components/AddTransactionModal";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import StatsCard from "@/components/StatsCard";
import ExpenseChart from "@/components/ExpenseChart";
import TransactionList from "@/components/TransactionList";
import AIRecommendation from "@/components/AIRecommendation";
import BudgetProgress from "@/components/BudgetProgress";
import FinancialScore from "@/components/FinancialScore";
import FinancePieChart from "@/components/FinancePieChart";
import useDarkMode from "@/hooks/useDarkMode";
import CategoryPieChart from "@/components/CategoryPieChart";
import QuickInsights from "@/components/QuickInsights";

const safeNumber = (value) => Number(value || 0);

const formatIDR = (value) =>
  safeNumber(value).toLocaleString("id-ID");

export default function Home() {

  const [activeMenu, setActiveMenu] =
  useState("Dashboard");

  const { darkMode, setDarkMode } =
  useDarkMode();

  const [open, setOpen] = useState(false);

  const [search, setSearch] = useState("");

const [filterType, setFilterType] =
  useState("all");

const {
  transactions,
  addTransaction,
  deleteTransaction,
} = useTransactions();

  const totalBalance = transactions.reduce(
    
  (acc, item) => acc + Number(item.amount),
  0
);

const totalIncome = transactions
  .filter((item) => item.type === "income")
  .reduce(
    (acc, item) =>
      acc + Number(item.amount),
    0
  );

const totalExpense = transactions
  .filter((item) => item.type === "expense")
  .reduce(
    (acc, item) =>
      acc + Number(item.amount),
    0
  );

const filteredTransactions =
  transactions.filter((item) => {

    const matchSearch =
      item.title
        .toLowerCase()
        .includes(
          search.toLowerCase()
        );

   const matchFilter =

  filterType === "all"
    ? true
    : filterType === "income"
    ? item.type === "income"
    : filterType === "expense"
    ? item.type === "expense"
    : item.category === filterType;

    return matchSearch && matchFilter;

  });

  return (
  <div
    className={
      darkMode
        ? "flex bg-gradient-to-br from-slate-950 via-slate-900 to-black min-h-screen text-white transition-all"
        : "flex bg-slate-100 min-h-screen text-black transition-all"
    }
  >

    <Sidebar
      activeMenu={activeMenu}
      setActiveMenu={setActiveMenu}
    />

    <div className="flex-1 p-8">

      <Topbar
        setOpen={setOpen}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {activeMenu === "Dashboard" && (

        <>

          <div className="flex flex-col md:flex-row gap-4 mt-6">

            <input
              type="text"
              placeholder="Cari transaksi..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="flex-1 p-4 rounded-2xl bg-slate-900 border border-slate-800 outline-none"
            />

            <select
              value={filterType}
              onChange={(e) =>
                setFilterType(e.target.value)
              }
              className="p-4 rounded-2xl bg-white/5 backdrop-blur-lg border border-slate-800 outline-none"
            >

              <option value="all">
                Semua
              </option>

              <option value="income">
                Pemasukan
              </option>

              <option value="expense">
                Pengeluaran
              </option>

            </select>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">

            <StatsCard
              title="Total Saldo"
              value={`Rp ${totalBalance.toLocaleString("id-ID")}`}
              color="from-violet-600 to-violet-800"
            />

            <StatsCard
              title="Pemasukan"
              value={`Rp ${totalIncome.toLocaleString("id-ID")}`}
              color="from-green-600 to-green-800"
            />

            <StatsCard
              title="Pengeluaran"
              value={`Rp ${formatIDR(totalExpense)}`}
              color="from-red-600 to-red-800"
            />

          </div>

          <div className="mt-6">

            <ExpenseChart />

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-6">

            <TransactionList
              transactions={filteredTransactions}
              deleteTransaction={deleteTransaction}
            />

            <AIRecommendation
              totalIncome={totalIncome}
              totalExpense={totalExpense}
            />

          </div>

          <div className="mt-6">

            <BudgetProgress
              totalExpense={totalExpense}
            />

          </div>

          <div className="mt-6">

            <QuickInsights
              totalBalance={totalBalance}
              totalIncome={totalIncome}
              totalExpense={totalExpense}
            />

          </div>

          <div className="mt-6">

            <CategoryPieChart
              transactions={transactions}
            />

          </div>

          <div className="mt-6">

            <FinancialScore
              totalIncome={totalIncome}
              totalExpense={totalExpense}
            />

          </div>

          <div className="mt-6">

            <FinancePieChart
              transactions={transactions}
            />

          </div>

        </>

      )}

      {activeMenu === "Transaksi" && (

  <div className="mt-6">

    <TransactionList
      transactions={filteredTransactions}
      deleteTransaction={deleteTransaction}
    />

  </div>

)}

    {activeMenu === "Budget" && (

  <div className="mt-6">

    <BudgetProgress
      totalExpense={totalExpense}
    />

    <div className="mt-6">

      <FinancialScore
        totalIncome={totalIncome}
        totalExpense={totalExpense}
      />

    </div>

  </div>

)}

     {activeMenu === "Laporan" && (

  <div className="mt-6">

    <FinancePieChart
      transactions={transactions}
    />

    <div className="mt-6">

      <CategoryPieChart
        transactions={transactions}
      />

    </div>

    <div className="mt-6">

      <ExpenseChart />

    </div>

  </div>

)}

      <AddTransactionModal
        open={open}
        onClose={() => setOpen(false)}
        onAdd={addTransaction}
      />

    </div>

  </div>
);
}