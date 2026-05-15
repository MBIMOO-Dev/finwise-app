"use client";

import { useEffect, useState } from "react";

export default function useDarkMode() {
  const [darkMode, setDarkMode] =
    useState(true);

  useEffect(() => {
    const saved =
      localStorage.getItem("darkMode");

    if (saved !== null) {
      setDarkMode(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "darkMode",
      JSON.stringify(darkMode)
    );
  }, [darkMode]);

  return {
    darkMode,
    setDarkMode,
  };
}