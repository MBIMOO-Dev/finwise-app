export default function Topbar({
  setOpen,
  darkMode,
  setDarkMode,
}) {
  return (
    <div className="flex justify-between items-center">

      <div>
        <h1 className="text-3xl font-bold">
          💸 Financial Dashboard
        </h1>

        <div className="mt-1">

  <p className="text-slate-400">
    Smart Financial Management
  </p>

  <p className="text-sm text-violet-400 mt-2">
    Welcome back, User 👋
  </p>

</div>
      </div>

      <div className="flex gap-3">

        <button
          onClick={() =>
            setDarkMode(!darkMode)
          }
          className="bg-slate-700 px-5 py-3 rounded-xl"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

        <button
          onClick={() => setOpen(true)}
          className="bg-gradient-to-r from-violet-600 to-purple-500
shadow-[0_0_25px_rgba(139,92,246,0.6)] hover:bg-violet-700 px-5 py-3 rounded-xl transition"
        >
          + Tambah
        </button>

      </div>

    </div>
  );
}