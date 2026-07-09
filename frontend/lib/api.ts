import { Role } from "@/lib/workflowData";

export const API =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export type Employee = { id: number; name: string; role: string; department: string; country: string; status: string };
export type LeaveRequest = { id: number; employeeName: string; leaveType: string; fromDate: string; toDate: string; status: string };
export type Expense = { id: number; employeeName: string; category: string; amount: number; currency: string; status: string };
export type Announcement = { id: number; title: string; message: string; acknowledged: boolean };
export type PayrollRecord = { id: number; employeeName: string; country: string; grossPay: number; tax: number; netPay: number; month: string };
export type Training = { id: number; title: string; level: string; status: string };
export type Candidate = { id: number; name: string; appliedRole: string; stage: string };
export type Activity = { type: string; title: string; status: string };
export type AttendanceRecord = {
  id: number;
  employeeName: string;
  workDate: string;
  clockIn: string | null;
  clockOut: string | null;
  totalHours: number;
  overtimeHours: number;
  method: string;
  location: string;
  status: string;
};
export type Analytics = {
  employees: number;
  modules: number;
  pendingLeaves: number;
  pendingExpenses: number;
  announcements: number;
  acknowledgedAnnouncements?: number;
  approvedLeaves?: number;
  rejectedLeaves?: number;
  approvedExpenses?: number;
  rejectedExpenses?: number;
  attendanceToday?: number;
  activeClockIns?: number;
  totalAttendanceHours?: number;
};
export type EmployeeForm = { name: string; role: string; department: string; country: string; status: string };
export type LeaveForm = { employeeName: string; leaveType: string; fromDate: string; toDate: string };
export type ExpenseForm = { employeeName: string; category: string; amount: string; currency: string };
export type AnnouncementForm = { title: string; message: string };
export type AttendanceClockForm = { employeeName: string; method: string; location: string };
export type AuthUser = { id: number; name: string; email: string; role: Role; title: string };
export type LoginForm = { role: Role; email: string; password: string };

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers ?? {}),
    },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Request failed: ${res.status}`);
  }

  return res.json() as Promise<T>;
}

export const workflowApi = {
  login: (data: LoginForm) => request<AuthUser>("/api/login", { method: "POST", body: JSON.stringify(data) }),
  employees: () => request<Employee[]>("/api/employees"),
  addEmployee: (data: EmployeeForm) => request<Employee>("/api/employees", { method: "POST", body: JSON.stringify(data) }),
  updateEmployee: (id: number, data: EmployeeForm) => request<Employee>(`/api/employees/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteEmployee: (id: number) => request<{ message: string }>(`/api/employees/${id}`, { method: "DELETE" }),

  leaves: () => request<LeaveRequest[]>("/api/leave-requests"),
  applyLeave: (data: LeaveForm) => request<LeaveRequest>("/api/leave-requests", { method: "POST", body: JSON.stringify(data) }),
  decideLeave: (id: number, status: string) => request<LeaveRequest>(`/api/leave-requests/${id}/decision`, { method: "POST", body: JSON.stringify({ status }) }),

  expenses: () => request<Expense[]>("/api/expenses"),
  submitExpense: (data: Omit<ExpenseForm, "amount"> & { amount: number }) => request<Expense>("/api/expenses", { method: "POST", body: JSON.stringify(data) }),
  decideExpense: (id: number, status: string) => request<Expense>(`/api/expenses/${id}/decision`, { method: "POST", body: JSON.stringify({ status }) }),

  payroll: () => request<PayrollRecord[]>("/api/payroll"),
  training: () => request<Training[]>("/api/training"),
  candidates: () => request<Candidate[]>("/api/candidates"),

  announcements: () => request<Announcement[]>("/api/announcements"),
  createAnnouncement: (data: AnnouncementForm) => request<Announcement>("/api/announcements", { method: "POST", body: JSON.stringify(data) }),
  acknowledgeAnnouncement: (id: number) => request<Announcement>(`/api/announcements/${id}/acknowledge`, { method: "POST" }),

  attendance: () => request<AttendanceRecord[]>("/api/attendance"),
  todayAttendance: (employeeName: string) => request<AttendanceRecord | null>(`/api/attendance/today/${encodeURIComponent(employeeName)}`),
  clockIn: (data: AttendanceClockForm) => request<AttendanceRecord>("/api/attendance/clock-in", { method: "POST", body: JSON.stringify(data) }),
  clockOut: (data: AttendanceClockForm) => request<AttendanceRecord>("/api/attendance/clock-out", { method: "POST", body: JSON.stringify(data) }),

  analytics: () => request<Analytics>("/api/analytics/summary"),
  activity: () => request<Activity[]>("/api/activity"),
  copilot: (prompt: string, role: Role) => request<{ reply: string }>("/api/copilot", { method: "POST", body: JSON.stringify({ prompt, role }) }),
};
