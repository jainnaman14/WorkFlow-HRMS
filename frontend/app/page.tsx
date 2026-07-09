"use client";

import { useEffect, useMemo, useState } from "react";
import { Role } from "@/lib/workflowData";
import { AuthUser } from "@/lib/api";
import { sidebarByRole } from "@/lib/navigation";
import { useWorkflow } from "@/hooks/useWorkflow";
import { LoginScreen } from "@/components/LoginScreen";
import { Shell } from "@/components/Shell";
import { Toast } from "@/components/UI";
import { Dashboard } from "@/components/Dashboard";
import { EmployeeDirectory } from "@/components/EmployeeDirectory";
import { LeaveManagement } from "@/components/LeaveManagement";
import { Expenses } from "@/components/Expenses";
import { Announcements } from "@/components/Announcements";
import { Attendance } from "@/components/Attendance";
import { CopilotPanel } from "@/components/CopilotPanel";
import { ModulePlaceholder } from "@/components/ModulePlaceholder";

function getFallbackProfile(role: Role) {
  if (role === "Employee") return { name: "Sarah Johnson", sub: "Software Engineer", email: "sarah@workflow.com" };
  if (role === "Manager") return { name: "Michael Brown", sub: "Engineering Manager", email: "michael@workflow.com" };
  if (role === "HR") return { name: "Priya Sharma", sub: "HR Specialist", email: "priya@workflow.com" };
  return { name: "David Wilson", sub: "System Administrator", email: "admin@workflow.com" };
}

function getGreeting(role: Role) {
  if (role === "Employee") return "Your personal HR workspace for attendance, leaves, payslips and learning.";
  if (role === "Manager") return "Review requests, guide your team and keep approvals moving.";
  if (role === "HR") return "Manage people operations, recruitment, announcements and analytics.";
  return "Control users, documents, system settings and workforce intelligence.";
}

export default function Home() {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [role, setRole] = useState<Role>("Employee");
  const [activeModule, setActiveModule] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const fallbackProfile = getFallbackProfile(role);
  const profile = currentUser ? { name: currentUser.name, sub: currentUser.title, email: currentUser.email } : fallbackProfile;
  const greeting = useMemo(() => getGreeting(role), [role]);
  const workflow = useWorkflow(role, profile.name);

  useEffect(() => {
    if (currentUser) workflow.loadData();
  }, [currentUser, workflow.loadData]);

  const normalizedSearch = search.trim().toLowerCase();

const filteredEmployees = useMemo(
  () =>
    workflow.employees.filter((e) =>
      `${e.name} ${e.role} ${e.department} ${e.country}`
        .toLowerCase()
        .includes(normalizedSearch)
    ),
  [workflow.employees, normalizedSearch]
);

const searchResults = useMemo(() => {
  if (!normalizedSearch) return [];

  const moduleResults = sidebarByRole[role]
    .filter((item) => item.label.toLowerCase().includes(normalizedSearch))
    .map((item) => ({
      type: "Module",
      title: item.label,
      subtitle: "Open module",
      action: () => setActiveModule(item.label),
    }));

  const employeeResults = workflow.employees
    .filter((e) =>
      `${e.name} ${e.role} ${e.department} ${e.country}`
        .toLowerCase()
        .includes(normalizedSearch)
    )
    .slice(0, 5)
    .map((e) => ({
      type: "Employee",
      title: e.name,
      subtitle: `${e.role} • ${e.department} • ${e.country}`,
      action: () => setActiveModule(role === "Employee" ? "Dashboard" : "Employees"),
    }));

  return [...moduleResults, ...employeeResults].slice(0, 8);
}, [normalizedSearch, role, workflow.employees]);


  function loginAs(user: AuthUser) {
    setRole(user.role);
    setActiveModule("Dashboard");
    setSearch("");
    setCurrentUser(user);
  }

  function renderContent() {
    const allowed = sidebarByRole[role].some((item) => item.label === activeModule);

    if (!allowed) {
      return (
        <div className={`rounded-[2rem] border p-8 ${darkMode ? "border-rose-800 bg-rose-950/30 text-rose-100" : "border-rose-200 bg-rose-50 text-rose-900"}`}>
          <h3 className="text-2xl font-black">Access restricted</h3>
          <p className="mt-2 text-sm">Your {role} workspace does not include {activeModule}.</p>
        </div>
      );
    }

    if (activeModule === "Dashboard" || activeModule === "Analytics") {
      return (
        <Dashboard
          darkMode={darkMode}
          role={role}
          profileName={profile.name}
          analytics={workflow.analytics}
          leaves={workflow.leaves}
          expenses={workflow.expenses}
          announcements={workflow.announcements}
          activity={workflow.activity}
          leaveStatus={workflow.leaveStatus}
          expenseStatus={workflow.expenseStatus}
          attendanceStatus={workflow.attendanceStatus}
          setActiveModule={setActiveModule}
          copilotPrompt={workflow.copilotPrompt}
          setCopilotPrompt={workflow.setCopilotPrompt}
          copilotReply={workflow.copilotReply}
          askCopilot={workflow.askCopilot}
        />
      );
    }

    if (activeModule === "Employees" || activeModule === "Team Management") {
      return (
        <EmployeeDirectory
          darkMode={darkMode}
          role={role}
          activeModule={activeModule}
          employees={filteredEmployees}
          employeeForm={workflow.employeeForm}
          editingEmployeeId={workflow.editingEmployeeId}
          setEmployeeForm={workflow.setEmployeeForm}
          saveEmployee={workflow.saveEmployee}
          startEditEmployee={workflow.startEditEmployee}
          deleteEmployee={workflow.deleteEmployee}
          resetEmployeeForm={workflow.resetEmployeeForm}
        />
      );
    }



    if (activeModule === "Attendance") {
      return (
        <Attendance
          darkMode={darkMode}
          role={role}
          profileName={profile.name}
          attendance={workflow.attendance}
          todaysAttendance={workflow.todaysAttendance}
          attendanceStatus={workflow.attendanceStatus}
          attendanceLocation={workflow.attendanceLocation}
          setAttendanceLocation={workflow.setAttendanceLocation}
          attendanceMethod={workflow.attendanceMethod}
          setAttendanceMethod={workflow.setAttendanceMethod}
          clockIn={workflow.clockIn}
          clockOut={workflow.clockOut}
        />
      );
    }

    if (activeModule === "Leave Management") {
      return (
        <LeaveManagement
          darkMode={darkMode}
          role={role}
          leaves={workflow.leaves}
          leaveForm={workflow.leaveForm}
          setLeaveForm={workflow.setLeaveForm}
          applyLeave={workflow.applyLeave}
          decideLeave={workflow.decideLeave}
        />
      );
    }

    if (activeModule === "Expenses & Reimbursements") {
      return (
        <Expenses
          darkMode={darkMode}
          role={role}
          expenses={workflow.expenses}
          expenseForm={workflow.expenseForm}
          setExpenseForm={workflow.setExpenseForm}
          submitExpense={workflow.submitExpense}
          decideExpense={workflow.decideExpense}
        />
      );
    }

    if (activeModule === "Announcements") {
      return (
        <Announcements
          darkMode={darkMode}
          role={role}
          announcements={workflow.announcements}
          announcementForm={workflow.announcementForm}
          setAnnouncementForm={workflow.setAnnouncementForm}
          createAnnouncement={workflow.createAnnouncement}
          acknowledgeAnnouncement={workflow.acknowledgeAnnouncement}
        />
      );
    }

    if (activeModule === "HR Copilot") {
      return (
        <CopilotPanel
          darkMode={darkMode}
          copilotPrompt={workflow.copilotPrompt}
          setCopilotPrompt={workflow.setCopilotPrompt}
          copilotReply={workflow.copilotReply}
          askCopilot={workflow.askCopilot}
        />
      );
    }

    return <ModulePlaceholder activeModule={activeModule} darkMode={darkMode} payroll={workflow.payroll} training={workflow.training} candidates={workflow.candidates} />;
  }

  if (!currentUser) {
    return <LoginScreen darkMode={darkMode} setDarkMode={setDarkMode} onLogin={loginAs} />;
  }

  return (
    <>
      <Toast message={workflow.toast} />
      <Shell
        role={role}
        activeModule={activeModule}
        search={search}
        searchResults={searchResults}
        darkMode={darkMode}
        profileName={profile.name}
        profileSub={profile.sub}
        pendingCount={workflow.leaveStatus.pending + workflow.expenseStatus.pending}
        greeting={greeting}
        setSearch={setSearch}
        setDarkMode={setDarkMode}
        setActiveModule={setActiveModule}
        logout={() => { setCurrentUser(null); setSearch(""); setActiveModule("Dashboard"); }}
      >
        {workflow.loading ? (
          <div className={`rounded-[2rem] p-10 text-center font-black shadow-sm ring-1 ${darkMode ? "bg-slate-900 text-slate-300 ring-slate-700" : "bg-white text-slate-600 ring-slate-200"}`}>
            Loading live HRMS data...
          </div>
        ) : (
          renderContent()
        )}
      </Shell>
    </>
  );
}
