import { useState, useEffect } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import CampaignTable from "./components/CampaignTable";
import data from "./data/campaigns.json";

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [dark, setDark] = useState(false);

  // On first mount, check localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    } else {
      document.documentElement.classList.remove("dark");
      setDark(false);
    }
  }, []);

  const toggleTheme = () => {
    if (document.documentElement.classList.contains("dark")) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDark(true);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header toggleTheme={toggleTheme} isDark={dark} />

        <main className="p-6 md:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex gap-3">
              <button
                onClick={() => setTab("dashboard")}
                className={`px-4 py-2 rounded-lg ${
                  tab === "dashboard"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 dark:bg-gray-700"
                }`}
              >
                Dashboard
              </button>

              <button
                onClick={() => setTab("data")}
                className={`px-4 py-2 rounded-lg ${
                  tab === "data"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 dark:bg-gray-700"
                }`}
              >
                Raw Data
              </button>
            </div>

            {tab === "dashboard" ? (
              <Dashboard campaigns={data.campaigns} />
            ) : (
              <CampaignTable campaigns={data.campaigns} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}