import { Role } from "@/lib/workflowData";
import { AttendanceRecord } from "@/lib/api";
import { Avatar, Panel, StatCard, StatusPill, TextInput } from "@/components/UI";

function formatTime(value: string | null) {
  if (!value) return "Active";
  return new Date(value).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function Attendance({
  darkMode,
  role,
  profileName,
  attendance,
  todaysAttendance,
  attendanceStatus,
  attendanceLocation,
  setAttendanceLocation,
  attendanceMethod,
  setAttendanceMethod,
  clockIn,
  clockOut,
}: {
  darkMode: boolean;
  role: Role;
  profileName: string;
  attendance: AttendanceRecord[];
  todaysAttendance: AttendanceRecord | null;
  attendanceStatus: { today: number; active: number; totalHours: number };
  attendanceLocation: string;
  setAttendanceLocation: (value: string) => void;
  attendanceMethod: string;
  setAttendanceMethod: (value: string) => void;
  clockIn: () => void;
  clockOut: () => void;
}) {
  const isEmployee = role === "Employee";
  const records = isEmployee ? attendance.filter((item) => item.employeeName === profileName) : attendance;
  const active = Boolean(todaysAttendance?.clockIn && !todaysAttendance?.clockOut);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard darkMode={darkMode} label="Today Records" value={attendanceStatus.today} note="Live PostgreSQL attendance" icon="📅" tone="from-blue-500 to-cyan-500" />
        <StatCard darkMode={darkMode} label="Active Clock-ins" value={attendanceStatus.active} note="Currently working" icon="🟢" tone="from-emerald-500 to-teal-500" />
        <StatCard darkMode={darkMode} label="Logged Hours" value={attendanceStatus.totalHours.toFixed(1)} note="Total stored hours" icon="⏱️" tone="from-violet-500 to-indigo-600" />
      </div>

      {isEmployee && (
        <Panel darkMode={darkMode} title="My Attendance" action={active ? "Clocked In" : "Ready"}>
          <div className={`rounded-[1.5rem] p-6 ${darkMode ? "bg-slate-800" : "bg-gradient-to-br from-indigo-50 via-white to-blue-50"}`}>
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <Avatar name={profileName} size="lg" />
                <div>
                  <h3 className="text-2xl font-black">{profileName}</h3>
                  <p className={`mt-1 text-sm font-semibold ${darkMode ? "text-slate-300" : "text-slate-600"}`}>Clock in/out with method and location verification.</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs font-black">
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">Location verified</span>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">IP validated</span>
                    <span className="rounded-full bg-violet-50 px-3 py-1 text-violet-700">Self-service</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-bold ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Today status</p>
                <p className="mt-1 text-2xl font-black">{todaysAttendance?.status ?? "Not marked"}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-[1fr_1fr_auto_auto] md:items-center">
              <TextInput darkMode={darkMode} value={attendanceLocation} onChange={(e) => setAttendanceLocation(e.target.value)} placeholder="Location" />
              <select value={attendanceMethod} onChange={(e) => setAttendanceMethod(e.target.value)} className={`rounded-xl border p-3 text-sm outline-none ${darkMode ? "border-slate-700 bg-slate-900 text-white" : "border-indigo-100 bg-white text-slate-950"}`}>
                <option>Selfie + IP</option>
                <option>Manual</option>
                <option>Biometric</option>
                <option>Remote IP</option>
              </select>
              <button onClick={clockIn} disabled={active} className={`rounded-xl px-5 py-3 text-sm font-black text-white ${active ? "bg-slate-400" : "bg-emerald-600 hover:bg-emerald-700"}`}>Clock In</button>
              <button onClick={clockOut} disabled={!active} className={`rounded-xl px-5 py-3 text-sm font-black text-white ${active ? "bg-rose-600 hover:bg-rose-700" : "bg-slate-400"}`}>Clock Out</button>
            </div>

            {todaysAttendance && (
              <div className="mt-6 grid gap-3 md:grid-cols-4">
                <div className={`rounded-2xl p-4 ${darkMode ? "bg-slate-900" : "bg-white"}`}><p className="text-xs font-black text-slate-500">Clock In</p><p className="mt-1 font-black">{formatTime(todaysAttendance.clockIn)}</p></div>
                <div className={`rounded-2xl p-4 ${darkMode ? "bg-slate-900" : "bg-white"}`}><p className="text-xs font-black text-slate-500">Clock Out</p><p className="mt-1 font-black">{formatTime(todaysAttendance.clockOut)}</p></div>
                <div className={`rounded-2xl p-4 ${darkMode ? "bg-slate-900" : "bg-white"}`}><p className="text-xs font-black text-slate-500">Total Hours</p><p className="mt-1 font-black">{todaysAttendance.totalHours}h</p></div>
                <div className={`rounded-2xl p-4 ${darkMode ? "bg-slate-900" : "bg-white"}`}><p className="text-xs font-black text-slate-500">Overtime</p><p className="mt-1 font-black">{todaysAttendance.overtimeHours}h</p></div>
              </div>
            )}
          </div>
        </Panel>
      )}

      <Panel darkMode={darkMode} title={isEmployee ? "My Attendance History" : "Team Attendance Report"} action="Database">
        <div className="grid gap-4">
          {records.map((record) => (
            <div key={record.id} className={`rounded-[1.25rem] border p-5 shadow-sm ${darkMode ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-white"}`}>
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-3">
                  <Avatar name={record.employeeName} />
                  <div>
                    <p className="font-black">{record.employeeName}</p>
                    <p className={`text-sm font-semibold ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{formatDate(record.workDate)} • {record.location}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <StatusPill status={record.status} />
                  <span className="rounded-full bg-blue-50 px-3 py-1 font-black text-blue-700">In: {formatTime(record.clockIn)}</span>
                  <span className="rounded-full bg-violet-50 px-3 py-1 font-black text-violet-700">Out: {formatTime(record.clockOut)}</span>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 font-black text-emerald-700">{record.totalHours}h</span>
                  <span className="rounded-full bg-amber-50 px-3 py-1 font-black text-amber-700">OT {record.overtimeHours}h</span>
                </div>
              </div>
            </div>
          ))}
          {records.length === 0 && <div className={`rounded-2xl p-6 text-center font-black ${darkMode ? "bg-slate-800 text-slate-300" : "bg-slate-50 text-slate-500"}`}>No attendance records yet.</div>}
        </div>
      </Panel>
    </div>
  );
}
