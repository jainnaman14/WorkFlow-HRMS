import { Role } from "@/lib/workflowData";
import { Activity, Analytics, Announcement, Expense, LeaveRequest } from "@/lib/api";
import { quickActionsByRole } from "@/lib/navigation";
import { ChartBar, Panel, StatCard, StatusPill } from "@/components/UI";
import { CopilotPanel } from "@/components/CopilotPanel";

type DashboardProps = {
  darkMode: boolean;
  role: Role;
  profileName: string;
  analytics: Analytics | null;
  leaves: LeaveRequest[];
  expenses: Expense[];
  announcements: Announcement[];
  activity: Activity[];
  leaveStatus: { pending: number; approved: number; rejected: number };
  expenseStatus: { pending: number; approved: number; rejected: number };
  attendanceStatus: { today: number; active: number; totalHours: number };
  setActiveModule: (module: string) => void;
  copilotPrompt: string;
  setCopilotPrompt: (value: string) => void;
  copilotReply: string;
  askCopilot: () => void;
};

export function Dashboard({ darkMode, role, profileName, analytics, leaves, expenses, announcements, activity, leaveStatus, expenseStatus, attendanceStatus, setActiveModule, copilotPrompt, setCopilotPrompt, copilotReply, askCopilot }: DashboardProps) {
  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-500 p-8 text-white shadow-xl">
        <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
        <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-4xl font-black">Good morning, {profileName.split(" ")[0]}! 👋</h2>
            <p className="mt-3 max-w-2xl text-lg text-indigo-100">Here&apos;s what&apos;s happening in your workspace today.</p>
            <p className="mt-5 text-sm font-bold text-white/80">{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
          </div>
          <div className="hidden rounded-[2rem] bg-white/15 p-5 backdrop-blur md:block"><div className="text-6xl">🙌</div></div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard darkMode={darkMode} label="Total Employees" value={analytics?.employees ?? 0} note="Live PostgreSQL data" icon="👥" tone="from-violet-500 to-indigo-600" />
        <StatCard darkMode={darkMode} label="Pending Leaves" value={leaveStatus.pending} note="Requires approval" icon="✅" tone="from-emerald-500 to-teal-500" />
        <StatCard darkMode={darkMode} label="Pending Expenses" value={expenseStatus.pending} note="Finance review" icon="💳" tone="from-blue-500 to-cyan-500" />
        <StatCard darkMode={darkMode} label="Attendance Today" value={analytics?.attendanceToday ?? attendanceStatus.today} note="Clock-in database" icon="📅" tone="from-pink-500 to-rose-500" />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel darkMode={darkMode} title="Leave Overview" action="Live">
          <div className="space-y-5">
            <ChartBar darkMode={darkMode} label="Pending" value={leaveStatus.pending} total={leaves.length} color="bg-violet-600" />
            <ChartBar darkMode={darkMode} label="Approved" value={leaveStatus.approved} total={leaves.length} color="bg-emerald-500" />
            <ChartBar darkMode={darkMode} label="Rejected" value={leaveStatus.rejected} total={leaves.length} color="bg-rose-500" />
          </div>
        </Panel>
        <Panel darkMode={darkMode} title="Expense Overview" action="Live">
          <div className="space-y-5">
            <ChartBar darkMode={darkMode} label="Pending / Review" value={expenseStatus.pending} total={expenses.length} color="bg-violet-600" />
            <ChartBar darkMode={darkMode} label="Approved" value={expenseStatus.approved} total={expenses.length} color="bg-emerald-500" />
            <ChartBar darkMode={darkMode} label="Rejected" value={expenseStatus.rejected} total={expenses.length} color="bg-rose-500" />
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel darkMode={darkMode} title="Quick Actions">
          <div className="grid gap-4 sm:grid-cols-2">
            {quickActionsByRole[role].map((item) => (
              <button key={item.title} onClick={() => setActiveModule(item.module)} className={`rounded-2xl p-4 text-left transition hover:-translate-y-1 hover:shadow-lg ${darkMode ? "bg-slate-800 hover:bg-slate-700" : "bg-slate-50 hover:bg-white"}`}>
                <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-2xl text-white shadow-lg`}>{item.icon}</div>
                <p className={`text-sm font-black ${darkMode ? "text-white" : "text-slate-900"}`}>{item.title}</p>
              </button>
            ))}
          </div>
        </Panel>
        <Panel darkMode={darkMode} title="Latest Announcement">
          <div className={`rounded-[1.25rem] p-6 ${darkMode ? "bg-slate-800" : "bg-gradient-to-br from-indigo-50 to-violet-50"}`}>
            <div className="text-5xl">📣</div>
            <h4 className={`mt-4 text-lg font-black ${darkMode ? "text-white" : "text-indigo-950"}`}>{announcements[0]?.title ?? "No announcement yet"}</h4>
            <p className={`mt-2 text-sm leading-6 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>{announcements[0]?.message ?? "HR announcements will appear here in real time."}</p>
            <p className="mt-5 text-xs font-bold text-indigo-500">By HR Team</p>
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel darkMode={darkMode} title="Recent Activity" action="API">
          <div className="space-y-3">
            {activity.slice(0, 6).map((item, index) => (
              <div key={`${item.title}-${index}`} className={`rounded-2xl p-4 ${darkMode ? "bg-slate-800" : "bg-slate-50"}`}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-black">{item.title}</p>
                    <p className={`mt-1 text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{item.type}</p>
                  </div>
                  <StatusPill status={item.status} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <CopilotPanel darkMode={darkMode} copilotPrompt={copilotPrompt} setCopilotPrompt={setCopilotPrompt} copilotReply={copilotReply} askCopilot={askCopilot} />
      </div>
    </div>
  );
}
