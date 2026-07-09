import { Role } from "@/lib/workflowData";
import { LeaveForm, LeaveRequest } from "@/lib/api";
import { Avatar, Panel, StatusPill, TextInput } from "@/components/UI";

export function LeaveManagement({ darkMode, role, leaves, leaveForm, setLeaveForm, applyLeave, decideLeave }: {
  darkMode: boolean;
  role: Role;
  leaves: LeaveRequest[];
  leaveForm: LeaveForm;
  setLeaveForm: (form: LeaveForm) => void;
  applyLeave: () => void;
  decideLeave: (id: number, status: string) => void;
}) {
  return (
    <Panel darkMode={darkMode} title={role === "Employee" ? "My Leave Requests" : "Leave Approvals"}>
      {role === "Employee" && (
        <div className={`mb-5 rounded-[1.25rem] p-5 ${darkMode ? "bg-slate-800" : "bg-indigo-50"}`}>
          <h4 className={`font-black ${darkMode ? "text-white" : "text-indigo-950"}`}>Apply Leave</h4>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <TextInput darkMode={darkMode} value={leaveForm.leaveType} onChange={(e) => setLeaveForm({ ...leaveForm, leaveType: e.target.value })} placeholder="Leave type" />
            <TextInput darkMode={darkMode} type="date" value={leaveForm.fromDate} onChange={(e) => setLeaveForm({ ...leaveForm, fromDate: e.target.value })} />
            <TextInput darkMode={darkMode} type="date" value={leaveForm.toDate} onChange={(e) => setLeaveForm({ ...leaveForm, toDate: e.target.value })} />
          </div>
          <button onClick={applyLeave} className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-black text-white">Submit Leave Request</button>
        </div>
      )}
      <div className="grid gap-4">
        {leaves.map((leave) => (
          <div key={leave.id} className={`rounded-[1.25rem] border p-5 shadow-sm ${darkMode ? "border-slate-700 bg-slate-800 text-white" : "border-slate-200 bg-white text-slate-950"}`}>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3">
                <Avatar name={leave.employeeName} />
                <div>
                  <p className="font-black">{leave.employeeName}</p>
                  <p className={`text-sm font-semibold ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{leave.leaveType}</p>
                  <p className={`text-xs ${darkMode ? "text-slate-500" : "text-slate-400"}`}>{new Date(leave.fromDate).toLocaleDateString()} - {new Date(leave.toDate).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusPill status={leave.status} />
                {(role === "Manager" || role === "HR" || role === "Admin") && (
                  <>
                    <button onClick={() => decideLeave(leave.id, "Approved")} className="rounded-xl bg-emerald-600 px-3 py-2 text-xs font-black text-white">Approve</button>
                    <button onClick={() => decideLeave(leave.id, "Rejected")} className="rounded-xl bg-rose-600 px-3 py-2 text-xs font-black text-white">Reject</button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}
