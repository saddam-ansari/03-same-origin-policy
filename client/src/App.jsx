
import { useState } from "react";
import OriginChecker from "./pages/OriginChecker";
import ApiAccess from "./pages/ApiAccess";
import DomAccess from "./pages/DomAccess";

function App() {
  const [page, setPage] = useState("origin");

  const tabs = [
    {
      id: "origin",
      label: "Origin Checker"
    },
    {
      id: "api",
      label: "API Access"
    },
    {
      id: "dom",
      label: "DOM Access"
    }
  ];

  return (
    <main className="min-h-screen bg-slate-100 p-4 sm:p-8">

      <div className="mx-auto max-w-4xl">

        <header className="mb-6">

          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            Project 03
          </span>

          <h1 className="mt-3 text-3xl font-bold text-slate-900">
            Browser Origin Security Lab
          </h1>

          <p className="mt-2 text-slate-600">
            Learn how Same-Origin Policy protects
            web applications.
          </p>

          <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-4">

            <p className="text-sm text-blue-700">
              Current application origin
            </p>

            <p className="mt-1 break-all font-mono font-semibold text-blue-900">
              {window.location.origin}
            </p>

          </div>

        </header>

        <nav className="mb-6 flex flex-wrap gap-2">

          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setPage(tab.id)}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${page === tab.id
                ? "bg-blue-600 text-white"
                : "bg-white text-slate-700 hover:bg-slate-200"
                }`}
            >
              {tab.label}
            </button>
          ))}

        </nav>

        {page === "origin" && <OriginChecker />}
        {page === "api" && <ApiAccess />}
        {page === "dom" && <DomAccess />}

        <footer className="mt-6 text-center text-sm text-slate-500">
          Frontend Security Learning Series
        </footer>

      </div>

    </main>
  );
}

export default App;
