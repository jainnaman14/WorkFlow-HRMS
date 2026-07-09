export function Avatar({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" }) {
  const classes = size === "lg" ? "h-14 w-14 text-xl" : size === "sm" ? "h-9 w-9 text-sm" : "h-11 w-11 text-base";
  return (
    <div className={`${classes} flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 font-black text-white shadow-lg`}>
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

export function Panel({ title, action, children, darkMode }: { title: string; action?: string; children: React.ReactNode; darkMode: boolean }) {
  return (
    <section className={`rounded-[1.5rem] border p-5 shadow-sm transition ${darkMode ? "border-slate-700 bg-slate-900 text-slate-100" : "border-slate-200 bg-white text-slate-950"}`}>
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className={`text-lg font-black ${darkMode ? "text-white" : "text-slate-950"}`}>{title}</h3>
        {action && <span className={`rounded-full px-3 py-1 text-xs font-black ${darkMode ? "bg-indigo-500/20 text-indigo-200" : "bg-indigo-50 text-indigo-700"}`}>{action}</span>}
      </div>
      {children}
    </section>
  );
}

export function StatCard({ label, value, note, icon, tone, darkMode }: { label: string; value: string | number; note: string; icon: string; tone: string; darkMode: boolean }) {
  return (
    <div className={`group rounded-[1.5rem] border p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${darkMode ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-white"}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className={`text-sm font-semibold ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{label}</p>
          <p className={`mt-3 text-4xl font-black tracking-tight ${darkMode ? "text-white" : "text-slate-950"}`}>{value}</p>
        </div>
        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${tone} text-2xl text-white shadow-lg`}>{icon}</div>
      </div>
      <p className="mt-4 text-xs font-bold text-emerald-500">{note}</p>
    </div>
  );
}

export function ChartBar({ label, value, total, color, darkMode }: { label: string; value: number; total: number; color: string; darkMode: boolean }) {
  const width = total === 0 ? 0 : Math.max(6, Math.round((value / total) * 100));
  return (
    <div>
      <div className={`mb-2 flex justify-between text-xs font-bold ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className={`h-3 overflow-hidden rounded-full ${darkMode ? "bg-slate-800" : "bg-slate-100"}`}>
        <div className={`h-full rounded-full ${color}`} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

export function StatusPill({ status }: { status: string }) {
  const colors = status === "Approved" ? "bg-emerald-50 text-emerald-700" : status === "Rejected" ? "bg-rose-50 text-rose-700" : "bg-amber-50 text-amber-700";
  return <span className={`rounded-full px-3 py-1 text-xs font-black ${colors}`}>{status}</span>;
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement> & { darkMode: boolean; tone?: "indigo" | "orange" | "blue" }) {
  const { darkMode, tone = "indigo", className = "", ...rest } = props;
  const light = tone === "orange" ? "border-orange-100" : tone === "blue" ? "border-blue-100" : "border-indigo-100";
  return <input {...rest} className={`rounded-xl border p-3 text-sm outline-none ${darkMode ? "border-slate-700 bg-slate-900 text-white placeholder:text-slate-500" : `${light} bg-white text-slate-950`} ${className}`} />;
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { darkMode: boolean; tone?: "indigo" | "orange" | "blue" }) {
  const { darkMode, tone = "indigo", className = "", ...rest } = props;
  const light = tone === "orange" ? "border-orange-100" : tone === "blue" ? "border-blue-100" : "border-indigo-100";
  return <textarea {...rest} className={`rounded-xl border p-3 text-sm outline-none ${darkMode ? "border-slate-700 bg-slate-900 text-white placeholder:text-slate-500" : `${light} bg-white text-slate-950`} ${className}`} />;
}

export function Toast({ message }: { message: string }) {
  if (!message) return null;
  return <div className="fixed right-5 top-5 z-50 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-black text-white shadow-2xl">{message}</div>;
}
