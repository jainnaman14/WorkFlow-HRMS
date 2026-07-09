import { Role } from "@/lib/workflowData";
import { sidebarByRole } from "@/lib/navigation";
import { Avatar } from "@/components/UI";
import { ReactNode, useState } from "react";

type SearchResult = {
  type: string;
  title: string;
  subtitle: string;
  action: () => void;
};

type ShellProps = {
  role: Role;
  activeModule: string;
  search: string;
  searchResults?: {
  type: string;
  title: string;
  subtitle: string;
  action: () => void;
}[];
  darkMode: boolean;
  profileName: string;
  profileSub: string;
  pendingCount: number;
  greeting: string;
  children: ReactNode;
  setSearch: (value: string) => void;
  setDarkMode: (value: boolean) => void;
  setActiveModule: (value: string) => void;
  logout: () => void;
};

export function Shell({
  role,
  activeModule,
  search,
  searchResults = [],
  darkMode,
  profileName,
  profileSub,
  pendingCount,
  greeting,
  children,
  setSearch,
  setDarkMode,
  setActiveModule,
  logout,
}: ShellProps) {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    `${pendingCount} pending approval request${pendingCount === 1 ? "" : "s"}`,
    "Attendance records updated for today",
    "Payroll data synced with PostgreSQL",
    "New HRMS activity available",
  ];

  return (
    <main className={`min-h-screen ${darkMode ? "bg-slate-950 text-slate-100" : "bg-[#f6f8fb] text-slate-950"}`}>
      <div className="flex">
        <aside className="fixed inset-y-0 left-0 hidden w-72 overflow-y-auto bg-[#071026] p-5 text-white lg:block">
          <div className="flex items-center gap-3 rounded-3xl bg-white/5 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-2xl">👥</div>
            <div>
              <p className="text-xl font-black">WorkFlow</p>
              <p className="text-sm text-slate-300">HRMS</p>
            </div>
          </div>

          <nav className="mt-7 space-y-2">
            {sidebarByRole[role].map((item) => (
              <button
                key={item.label}
                onClick={() => setActiveModule(item.label)}
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-black transition ${
                  activeModule === item.label
                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-indigo-950/30"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-8 rounded-[1.5rem] bg-gradient-to-br from-violet-600 to-blue-600 p-5">
            <p className="text-lg font-black">Ask HR Copilot</p>
            <p className="mt-2 text-xs leading-5 text-indigo-100">
              Get instant answers to HR questions.
            </p>
            <button
              onClick={() => setActiveModule("HR Copilot")}
              className="mt-4 rounded-xl bg-white px-4 py-2 text-xs font-black text-indigo-700"
            >
              Chat now →
            </button>
          </div>
        </aside>

        <section className="min-h-screen w-full lg:ml-72">
          <header className={`sticky top-0 z-20 border-b px-4 py-4 backdrop-blur lg:px-8 ${darkMode ? "border-slate-800 bg-slate-950/90" : "border-slate-200 bg-white/90"}`}>
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex items-center gap-4">
                <button className={`rounded-2xl px-4 py-3 text-xl lg:hidden ${darkMode ? "bg-slate-900" : "bg-slate-100"}`}>
                  ☰
                </button>

                <div className="relative w-full xl:w-[460px]">
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search employees, modules, documents..."
                    className={`w-full rounded-2xl border px-5 py-3 text-sm outline-none focus:border-indigo-500 ${
                      darkMode
                        ? "border-slate-700 bg-slate-900 text-white placeholder:text-slate-500"
                        : "border-slate-200 bg-slate-50 text-slate-950"
                    }`}
                  />

                  {search && searchResults.length > 0 && (
                    <div
                      className={`absolute left-0 top-14 z-50 w-full rounded-3xl p-3 shadow-2xl ring-1 ${
                        darkMode
                          ? "bg-slate-900 text-white ring-slate-700"
                          : "bg-white text-slate-950 ring-slate-200"
                      }`}
                    >
                      {searchResults.map((result, index) => (
                        <button
                          key={`${result.type}-${result.title}-${index}`}
                          onClick={() => {
                            result.action();
                            setSearch("");
                          }}
                          className={`w-full rounded-2xl p-3 text-left text-sm transition ${
                            darkMode ? "hover:bg-slate-800" : "hover:bg-slate-50"
                          }`}
                        >
                          <p className="font-black">{result.title}</p>
                          <p className={`mt-1 text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                            {result.type} • {result.subtitle}
                          </p>
                        </button>
                      ))}
                    </div>
                  )}

                  {search && searchResults.length === 0 && (
                    <div
                      className={`absolute left-0 top-14 z-50 w-full rounded-3xl p-4 text-sm font-bold shadow-2xl ring-1 ${
                        darkMode
                          ? "bg-slate-900 text-slate-300 ring-slate-700"
                          : "bg-white text-slate-600 ring-slate-200"
                      }`}
                    >
                      No results found.
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className={`relative rounded-2xl px-4 py-3 text-xl font-black shadow-sm ring-1 ${
                      darkMode
                        ? "bg-slate-900 text-white ring-slate-700"
                        : "bg-white text-slate-900 ring-slate-200"
                    }`}
                  >
                    🔔
                    {pendingCount > 0 && (
                      <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-xs font-black text-white">
                        {pendingCount}
                      </span>
                    )}
                  </button>

                  {showNotifications && (
                    <div
                      className={`absolute right-0 top-14 z-50 w-80 rounded-3xl p-4 shadow-2xl ring-1 ${
                        darkMode
                          ? "bg-slate-900 text-white ring-slate-700"
                          : "bg-white text-slate-950 ring-slate-200"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-black">Notifications</h3>
                        <button
                          onClick={() => setShowNotifications(false)}
                          className={`text-xs font-black ${darkMode ? "text-slate-400" : "text-slate-500"}`}
                        >
                          Close
                        </button>
                      </div>

                      <div className="mt-4 space-y-3">
                        {notifications.map((item, index) => (
                          <div
                            key={index}
                            className={`rounded-2xl p-3 text-sm ${
                              darkMode ? "bg-slate-800" : "bg-slate-50"
                            }`}
                          >
                            <p className="font-bold">{item}</p>
                            <p className={`mt-1 text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                              Just now
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`rounded-2xl px-4 py-3 text-sm font-black ${
                    darkMode ? "bg-white text-slate-950" : "bg-slate-950 text-white"
                  }`}
                >
                  {darkMode ? "☀️" : "🌙"}
                </button>

                <div className={`rounded-2xl px-4 py-3 text-sm font-black ring-1 ${
                  darkMode ? "bg-slate-900 text-indigo-200 ring-slate-700" : "bg-indigo-50 text-indigo-700 ring-indigo-100"
                }`}>
                  {role} Portal
                </div>

                <div className={`flex items-center gap-3 rounded-2xl px-3 py-2 ring-1 ${
                  darkMode ? "bg-slate-900 ring-slate-700" : "bg-white ring-slate-200"
                }`}>
                  <Avatar name={profileName} />
                  <div className="hidden sm:block">
                    <p className="text-sm font-black">{profileName}</p>
                    <p className={`text-xs font-semibold ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                      {profileSub}
                    </p>
                  </div>
                </div>

                <button
                  onClick={logout}
                  className="rounded-2xl bg-rose-500 px-4 py-3 text-sm font-black text-white"
                >
                  Logout
                </button>
              </div>
            </div>
          </header>

          <div className="p-4 lg:p-8">
            <div className="mb-6">
              <h1 className="text-3xl font-black">{activeModule}</h1>
              <p className={`mt-1 text-sm font-semibold ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                {greeting}
              </p>
            </div>

            <div className="mb-5 flex gap-2 overflow-x-auto pb-2 lg:hidden">
              {sidebarByRole[role].map((item) => (
                <button
                  key={item.label}
                  onClick={() => setActiveModule(item.label)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-black ${
                    activeModule === item.label
                      ? "bg-indigo-600 text-white"
                      : darkMode
                      ? "bg-slate-900 text-slate-300 ring-1 ring-slate-700"
                      : "bg-white text-slate-600 ring-1 ring-slate-200"
                  }`}
                >
                  {item.icon} {item.label}
                </button>
              ))}
            </div>

            {children}

            <p className="mt-10 text-center text-lg font-black text-violet-500">
              People First, Always! ♡
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}