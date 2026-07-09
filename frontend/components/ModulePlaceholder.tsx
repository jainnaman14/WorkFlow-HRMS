import { Candidate, PayrollRecord, Training } from "@/lib/api";
import { Panel, StatusPill } from "@/components/UI";

export function ModulePlaceholder({ activeModule, darkMode, payroll, training, candidates }: { activeModule: string; darkMode: boolean; payroll: PayrollRecord[]; training: Training[]; candidates: Candidate[] }) {
  if (activeModule === "Payroll & Compliance") {
    return (
      <Panel darkMode={darkMode} title="Payroll Center" action="API">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {payroll.map((item) => (
            <div key={item.id} className={`rounded-2xl border p-5 ${darkMode ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-slate-50"}`}>
              <p className="font-black">{item.employeeName}</p>
              <p className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{item.country} • {item.month}</p>
              <p className="mt-4 text-2xl font-black">{item.netPay}</p>
              <p className="text-xs font-semibold text-emerald-500">Net pay processed</p>
            </div>
          ))}
        </div>
      </Panel>
    );
  }

  if (activeModule === "Training & Learning") {
    return (
      <Panel darkMode={darkMode} title="Learning Studio" action="API">
        <div className="grid gap-4 md:grid-cols-3">
          {training.map((item) => (
            <div key={item.id} className={`rounded-2xl border p-5 ${darkMode ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-slate-50"}`}>
              <div className="text-4xl">🎓</div>
              <p className="mt-3 font-black">{item.title}</p>
              <p className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{item.level}</p>
              <div className="mt-4"><StatusPill status={item.status} /></div>
            </div>
          ))}
        </div>
      </Panel>
    );
  }

  if (activeModule === "Recruitment") {
    return (
      <Panel darkMode={darkMode} title="Recruitment Pipeline" action="API">
        <div className="grid gap-4 md:grid-cols-3">
          {candidates.map((item) => (
            <div key={item.id} className={`rounded-2xl border p-5 ${darkMode ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-slate-50"}`}>
              <div className="text-4xl">🧲</div>
              <p className="mt-3 font-black">{item.name}</p>
              <p className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{item.appliedRole}</p>
              <p className="mt-3 text-xs font-black text-indigo-500">{item.stage}</p>
            </div>
          ))}
        </div>
      </Panel>
    );
  }

  const content: Record<string, { title: string; desc: string; icon: string }> = {
    Attendance: { title: "Attendance Hub", desc: "Track daily check-ins, working hours, shift summaries and attendance trends.", icon: "📅" },
    "Performance & Goals": { title: "Performance Workspace", desc: "Review goals, feedback cycles, manager notes and team performance health.", icon: "🎯" },
    Settings: { title: "System Settings", desc: "Manage platform configuration, user roles, module access and organizational preferences.", icon: "⚙️" },
    Documents: { title: "Document Vault", desc: "Store employee letters, policies, agreements, payslips and compliance documents securely.", icon: "📁" },
  };
  const item = content[activeModule] ?? { title: activeModule, desc: "This workspace is active in WorkFlow HRMS.", icon: "✨" };

  return (
    <Panel darkMode={darkMode} title={item.title}>
      <div className={`rounded-[1.5rem] p-8 ${darkMode ? "bg-slate-800" : "bg-gradient-to-br from-indigo-50 via-white to-blue-50"}`}>
        <div className="text-6xl">{item.icon}</div>
        <h3 className={`mt-5 text-2xl font-black ${darkMode ? "text-white" : "text-slate-950"}`}>{item.title}</h3>
        <p className={`mt-3 max-w-2xl text-sm leading-6 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>{item.desc}</p>
        <div className={`mt-6 rounded-2xl p-4 text-sm font-black shadow-sm ${darkMode ? "bg-slate-900 text-slate-200" : "bg-white text-slate-700"}`}>Phase 2-ready module using the same .NET API + PostgreSQL pattern.</div>
      </div>
    </Panel>
  );
}
