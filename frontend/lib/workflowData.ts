export type Role = "Employee" | "Manager" | "HR" | "Admin";

export const roles: Role[] = ["Employee", "Manager", "HR", "Admin"];

export const modules = [
  "Onboarding",
  "Attendance",
  "Leave Management",
  "Payroll & Compliance",
  "Documents",
  "Expenses & Reimbursements",
  "Performance & Goals",
  "Contributions",
  "Training & Learning",
  "Recruitment",
  "Recognition",
  "Announcements",
  "Team Management",
  "Analytics",
  "HR Copilot",
];

export const navByRole: Record<Role, string[]> = {
  Employee: ["Home", "Attendance", "Leave", "Payslip", "Copilot"],
  Manager: ["Team", "Approvals", "Goals", "Reports", "Copilot"],
  HR: ["People", "Payroll", "Recruitment", "Learning", "Analytics"],
  Admin: ["Modules", "Access", "Compliance", "Settings", "Analytics"],
};

export const statsByRole: Record<Role, { label: string; value: string }[]> = {
  Employee: [
    { label: "Attendance", value: "96%" },
    { label: "Leave Balance", value: "14" },
    { label: "Goals", value: "8/10" },
  ],
  Manager: [
    { label: "Team Members", value: "18" },
    { label: "Pending Approvals", value: "6" },
    { label: "Team Health", value: "92%" },
  ],
  HR: [
    { label: "Employees", value: "248" },
    { label: "Open Roles", value: "11" },
    { label: "Payroll Ready", value: "98%" },
  ],
  Admin: [
    { label: "Countries", value: "5" },
    { label: "Active Modules", value: "15" },
    { label: "Compliance", value: "Good" },
  ],
};

export const employees = [
  { name: "Sarah Johnson", role: "Software Engineer", country: "India", status: "Active" },
  { name: "Priya Sharma", role: "HR Specialist", country: "India", status: "Onboarding" },
  { name: "Michael Brown", role: "Engineering Manager", country: "USA", status: "Active" },
];

export const approvals = [
  { title: "Leave request", person: "Sarah Johnson", status: "Pending" },
  { title: "Expense reimbursement", person: "Michael Brown", status: "Review" },
  { title: "Training nomination", person: "Priya Sharma", status: "Approved" },
];
