import { useState, type FormEvent } from "react";
import { AuthUser, workflowApi } from "@/lib/api";
import { Role, roles } from "@/lib/workflowData";

const roleDetails: Record<
  Role,
  {
    title: string;
    subtitle: string;
    icon: string;
    placeholder: string;
    description: string;
  }
> = {
  Employee: {
    title: "Employee",
    subtitle: "Personal HR workspace",
    icon: "👤",
    placeholder: "sarah@workflow.com",
    description: "Access attendance, leave requests, payslips, expenses, training and announcements.",
  },
  Manager: {
    title: "Manager",
    subtitle: "Team approvals and reports",
    icon: "👥",
    placeholder: "michael@workflow.com",
    description: "Review team attendance, approve leave and expenses, and monitor team performance.",
  },
  HR: {
    title: "HR",
    subtitle: "People operations",
    icon: "💼",
    placeholder: "priya@workflow.com",
    description: "Manage employees, recruitment, payroll, compliance, announcements and analytics.",
  },
  Admin: {
    title: "Admin",
    subtitle: "System administration",
    icon: "🛡️",
    placeholder: "admin@workflow.com",
    description: "Control users, organization settings, system modules, analytics and access governance.",
  },
};

const featureCards = [
  {
    title: "Secure & Private",
    text: "Enterprise-grade access control for sensitive workforce data.",
    icon: "🔐",
  },
  {
    title: "Role-Based Access",
    text: "Each user sees only the dashboard, tools and workflows assigned to their role.",
    icon: "👥",
  },
  {
    title: "Smart Workforce Operations",
    text: "Centralized HR workflows for attendance, approvals, payroll and analytics.",
    icon: "📈",
  },
];

export function LoginScreen({
  darkMode,
  setDarkMode,
  onLogin,
}: {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  onLogin: (user: AuthUser) => void;
}) {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const selected = selectedRole ? roleDetails[selectedRole] : null;

  function chooseRole(role: Role) {
    setSelectedRole(role);
    setEmail("");
    setPassword("");
    setError("");
  }

  async function submitLogin(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();

    if (!selectedRole) {
      setError("Please select your account role to continue.");
      return;
    }

    if (!email.trim() || !password.trim()) {
      setError("Please enter your official email address and password.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const user = await workflowApi.login({
        role: selectedRole,
        email: email.trim(),
        password,
      });

      if (user.role !== selectedRole) {
        setError(`This account is registered under ${user.role}. Please select the correct login role.`);
        return;
      }

      onLogin(user);
    } catch (err) {
      console.error(err);
      setError("Unable to sign in with these credentials. Please verify your role, email and password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      className={`min-h-screen overflow-hidden ${
        darkMode
          ? "bg-slate-950 text-white"
          : "bg-[linear-gradient(135deg,#f7f5ff_0%,#ffffff_48%,#e8f2ff_100%)] text-slate-950"
      }`}
    >
      <section className="grid min-h-screen lg:grid-cols-[0.9fr_1.45fr]">
        <aside
          className={`relative hidden overflow-hidden px-14 py-12 lg:flex lg:flex-col lg:justify-between ${
            darkMode
              ? "bg-slate-950"
              : "bg-[radial-gradient(circle_at_top_left,#ede9fe_0%,#ffffff_50%,#f5f3ff_100%)]"
          }`}
        >
          <div className="absolute -left-28 bottom-[-180px] h-[360px] w-[360px] rounded-full border border-violet-200/70" />
          <div className="absolute -left-10 bottom-[-120px] h-[300px] w-[300px] rounded-full border border-indigo-200/70" />
          <div className="absolute right-16 top-24 grid grid-cols-6 gap-2 opacity-30">
            {Array.from({ length: 36 }).map((_, index) => (
              <span key={index} className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            ))}
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-[1.4rem] bg-gradient-to-br from-violet-600 to-indigo-600 text-4xl font-black text-white shadow-xl">
                W
              </div>
              <div>
                <p className="text-3xl font-black tracking-tight">WorkFlow</p>
                <p className="text-sm font-black tracking-wide text-violet-600">HRMS</p>
              </div>
            </div>

            <div className="mt-28">
              <h1 className="max-w-lg text-5xl font-black leading-tight tracking-tight">
                Welcome to <br />
                WorkFlow HRMS
              </h1>
              <div className="mt-7 h-1 w-24 rounded-full bg-violet-600" />
              <p className={`mt-7 max-w-md text-lg leading-8 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
                A unified HR platform to simplify workforce management, empower employees and support organizational growth.
              </p>
            </div>

            <div className="mt-14 space-y-6">
              {featureCards.map((feature) => (
                <div key={feature.title} className="flex max-w-md items-start gap-4">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl ${
                      darkMode ? "bg-slate-900" : "bg-violet-100"
                    }`}
                  >
                    {feature.icon}
                  </div>
                  <div>
                    <p className="font-black">{feature.title}</p>
                    <p className={`mt-1 text-sm leading-6 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                      {feature.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className={`relative z-10 text-xs ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
            © 2026 WorkFlow HRMS. Workforce management platform.
          </p>
        </aside>

        <div className="flex min-h-screen items-center justify-center px-5 py-8">
          <div
            className={`w-full max-w-5xl rounded-[2rem] p-6 shadow-2xl ring-1 md:p-10 ${
              darkMode
                ? "bg-slate-900/95 ring-slate-700"
                : "bg-white/95 ring-slate-200"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="mx-auto text-center">
                <div
                  className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full text-5xl ${
                    darkMode ? "bg-slate-800" : "bg-violet-100"
                  }`}
                >
                  {selected ? selected.icon : "🔐"}
                </div>
                <h2 className="mt-7 text-3xl font-black tracking-tight md:text-4xl">
                  {selected ? selected.title + " Sign In" : "Select your role to sign in"}
                </h2>
                <p className={`mt-3 text-sm md:text-base ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                  {selected
                    ? "Enter your official WorkFlow credentials to access your workspace."
                    : "Choose the role that matches your assigned account."}
                </p>
              </div>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`shrink-0 rounded-2xl px-4 py-2 text-sm font-black ${
                  darkMode ? "bg-white text-slate-950" : "bg-slate-950 text-white"
                }`}
              >
                {darkMode ? "☀️ Light" : "🌙 Dark"}
              </button>
            </div>

            {!selectedRole ? (
              <>
                <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                  {roles.map((role) => {
                    const detail = roleDetails[role];

                    return (
                      <button
                        key={role}
                        onClick={() => chooseRole(role)}
                        className={`group rounded-[1.5rem] border p-6 text-center transition hover:-translate-y-1 hover:border-violet-400 hover:shadow-xl ${
                          darkMode
                            ? "border-slate-700 bg-slate-800 hover:bg-slate-800/80"
                            : "border-slate-200 bg-white hover:bg-violet-50"
                        }`}
                      >
                        <div
                          className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full text-4xl transition group-hover:scale-105 ${
                            darkMode ? "bg-slate-900" : "bg-violet-100"
                          }`}
                        >
                          {detail.icon}
                        </div>

                        <h3 className="mt-6 text-xl font-black text-violet-600">{detail.title}</h3>
                        <p className={`mt-2 text-sm font-semibold ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
                          {detail.subtitle}
                        </p>
                        <p className={`mt-4 min-h-[72px] text-sm leading-6 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                          {detail.description}
                        </p>

                        <div className="mt-6 text-2xl font-black text-violet-600">›</div>
                      </button>
                    );
                  })}
                </div>

                <div className={`mt-10 border-t pt-6 text-center text-sm ${darkMode ? "border-slate-700 text-slate-400" : "border-slate-200 text-slate-500"}`}>
                  Secure access • Reliable workflows • Built for modern workforce operations
                </div>
              </>
            ) : (
              <form onSubmit={submitLogin} className="mx-auto mt-10 max-w-xl space-y-5">
                <div
                  className={`rounded-[1.5rem] border p-5 ${
                    darkMode ? "border-slate-700 bg-slate-800" : "border-violet-100 bg-violet-50"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-3xl text-white shadow-lg">
                      {selected?.icon}
                    </div>
                    <div>
                      <p className="text-lg font-black">{selected?.title} Workspace</p>
                      <p className={`mt-1 text-sm ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                        {selected?.subtitle}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedRole(null)}
                    className={`mt-4 text-sm font-black ${darkMode ? "text-indigo-300" : "text-indigo-600"}`}
                  >
                    ← Choose a different role
                  </button>
                </div>

                <div>
                  <label className={`text-xs font-black uppercase tracking-wide ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                    Email address
                  </label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={selected?.placeholder}
                    className={`mt-2 w-full rounded-2xl border px-4 py-3 text-sm outline-none focus:border-violet-500 ${
                      darkMode
                        ? "border-slate-700 bg-slate-800 text-white placeholder:text-slate-500"
                        : "border-slate-200 bg-slate-50 text-slate-950"
                    }`}
                  />
                </div>

                <div>
                  <label className={`text-xs font-black uppercase tracking-wide ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className={`mt-2 w-full rounded-2xl border px-4 py-3 text-sm outline-none focus:border-violet-500 ${
                      darkMode
                        ? "border-slate-700 bg-slate-800 text-white placeholder:text-slate-500"
                        : "border-slate-200 bg-slate-50 text-slate-950"
                    }`}
                  />
                </div>

                {error && (
                  <p className="rounded-2xl bg-rose-50 p-4 text-sm font-bold leading-6 text-rose-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-4 text-sm font-black text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-60"
                >
                  {loading ? "Signing in..." : `Sign in to ${selectedRole} workspace`}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}