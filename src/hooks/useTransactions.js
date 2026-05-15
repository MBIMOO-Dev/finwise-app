"use client";

import { useEffect, useState } from "react";

export default function useTransactions() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("transactions")) || [];

    setTransactions(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions((prev) => [transaction, ...prev]);
  };

const deleteTransaction = (index) => {
  setTransactions((prev) =>
    prev.filter((_, i) => i !== index)
  );
};

return {
  transactions,
  addTransaction,
  deleteTransaction,
};
}