import { Role } from "@/lib/workflowData";

export type NavItem = { label: string; icon: string };

export const sidebarByRole: Record<Role, NavItem[]> = {
  Employee: [
    { label: "Dashboard", icon: "🏠" },
    { label: "Attendance", icon: "📅" },
    { label: "Leave Management", icon: "🌴" },
    { label: "Expenses & Reimbursements", icon: "🧾" },
    { label: "Payroll & Compliance", icon: "💳" },
    { label: "Training & Learning", icon: "🎓" },
    { label: "HR Copilot", icon: "✨" },
  ],
  Manager: [
    { label: "Dashboard", icon: "🏠" },
    { label: "Team Management", icon: "👥" },
    { label: "Attendance", icon: "📅" },
    { label: "Leave Management", icon: "✅" },
    { label: "Expenses & Reimbursements", icon: "🧾" },
    { label: "Performance & Goals", icon: "🎯" },
    { label: "Analytics", icon: "📊" },
    { label: "HR Copilot", icon: "✨" },
  ],
  HR: [
    { label: "Dashboard", icon: "🏠" },
    { label: "Employees", icon: "👤" },
    { label: "Attendance", icon: "📅" },
    { label: "Recruitment", icon: "🧲" },
    { label: "Payroll & Compliance", icon: "💰" },
    { label: "Training & Learning", icon: "🎓" },
    { label: "Announcements", icon: "📣" },
    { label: "Analytics", icon: "📊" },
    { label: "HR Copilot", icon: "✨" },
  ],
  Admin: [
    { label: "Dashboard", icon: "🏠" },
    { label: "Employees", icon: "👤" },
    { label: "Attendance", icon: "📅" },
    { label: "Analytics", icon: "📊" },
    { label: "Settings", icon: "⚙️" },
    { label: "Documents", icon: "📁" },
    { label: "HR Copilot", icon: "✨" },
  ],
};

export const quickActionsByRole: Record<Role, { title: string; icon: string; module: string; color: string }[]> = {
  Employee: [
    { title: "Apply Leave", icon: "🌴", module: "Leave Management", color: "from-violet-500 to-purple-600" },
    { title: "Submit Expense", icon: "🧾", module: "Expenses & Reimbursements", color: "from-orange-500 to-amber-500" },
    { title: "Clock In", icon: "📅", module: "Attendance", color: "from-blue-500 to-cyan-500" },
    { title: "Ask Copilot", icon: "✨", module: "HR Copilot", color: "from-fuchsia-500 to-pink-500" },
  ],
  Manager: [
    { title: "Approve Leave", icon: "✅", module: "Leave Management", color: "from-emerald-500 to-teal-500" },
    { title: "Review Expense", icon: "🧾", module: "Expenses & Reimbursements", color: "from-orange-500 to-amber-500" },
    { title: "Team Overview", icon: "👥", module: "Team Management", color: "from-blue-500 to-indigo-500" },
    { title: "Reports", icon: "📊", module: "Analytics", color: "from-violet-500 to-purple-600" },
  ],
  HR: [
    { title: "Add Employee", icon: "➕", module: "Employees", color: "from-indigo-500 to-violet-600" },
    { title: "Recruitment", icon: "🧲", module: "Recruitment", color: "from-pink-500 to-rose-500" },
    { title: "Announce", icon: "📣", module: "Announcements", color: "from-blue-500 to-cyan-500" },
    { title: "Analytics", icon: "📊", module: "Analytics", color: "from-emerald-500 to-teal-500" },
  ],
  Admin: [
    { title: "Users", icon: "👤", module: "Employees", color: "from-indigo-500 to-violet-600" },
    { title: "Settings", icon: "⚙️", module: "Settings", color: "from-slate-600 to-slate-900" },
    { title: "Documents", icon: "📁", module: "Documents", color: "from-orange-500 to-amber-500" },
    { title: "Analytics", icon: "📊", module: "Analytics", color: "from-blue-500 to-cyan-500" },
  ],
};
