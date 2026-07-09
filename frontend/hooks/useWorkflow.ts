import { useCallback, useMemo, useState } from "react";
import { Role } from "@/lib/workflowData";
import {
  Activity,
  Analytics,
  AttendanceRecord,
  Announcement,
  AnnouncementForm,
  Employee,
  EmployeeForm,
  Expense,
  ExpenseForm,
  LeaveForm,
  LeaveRequest,
  PayrollRecord,
  Training,
  Candidate,
  workflowApi,
} from "@/lib/api";

export const emptyEmployeeForm: EmployeeForm = { name: "", role: "", department: "", country: "India", status: "Active" };

export function useWorkflow(role: Role, profileName: string) {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [payroll, setPayroll] = useState<PayrollRecord[]>([]);
  const [training, setTraining] = useState<Training[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [activity, setActivity] = useState<Activity[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState("");

  const [leaveForm, setLeaveForm] = useState<LeaveForm>({ employeeName: profileName, leaveType: "Casual", fromDate: "", toDate: "" });
  const [expenseForm, setExpenseForm] = useState<ExpenseForm>({ employeeName: profileName, category: "Travel", amount: "", currency: "INR" });
  const [announcementForm, setAnnouncementForm] = useState<AnnouncementForm>({ title: "", message: "" });
  const [employeeForm, setEmployeeForm] = useState<EmployeeForm>(emptyEmployeeForm);
  const [editingEmployeeId, setEditingEmployeeId] = useState<number | null>(null);
  const [attendanceLocation, setAttendanceLocation] = useState("Jaipur Office");
  const [attendanceMethod, setAttendanceMethod] = useState("Selfie + IP");
  const [copilotPrompt, setCopilotPrompt] = useState("");
  const [copilotReply, setCopilotReply] = useState("");

  const notify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }, []);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [employeesData, leavesData, expensesData, announcementsData, analyticsData, payrollData, trainingData, candidatesData, activityData, attendanceData] = await Promise.all([
        workflowApi.employees(),
        workflowApi.leaves(),
        workflowApi.expenses(),
        workflowApi.announcements(),
        workflowApi.analytics(),
        workflowApi.payroll(),
        workflowApi.training(),
        workflowApi.candidates(),
        workflowApi.activity(),
        workflowApi.attendance(),
      ]);
      setEmployees(employeesData);
      setLeaves(leavesData);
      setExpenses(expensesData);
      setAnnouncements(announcementsData);
      setAnalytics(analyticsData);
      setPayroll(payrollData);
      setTraining(trainingData);
      setCandidates(candidatesData);
      setActivity(activityData);
      setAttendance(attendanceData);
    } catch (error) {
      console.error(error);
      notify("Backend not reachable. Start .NET API.");
    } finally {
      setLoading(false);
    }
  }, [notify]);

  const leaveStatus = useMemo(() => ({
    pending: leaves.filter((x) => x.status === "Pending").length,
    approved: leaves.filter((x) => x.status === "Approved").length,
    rejected: leaves.filter((x) => x.status === "Rejected").length,
  }), [leaves]);

  const expenseStatus = useMemo(() => ({
    pending: expenses.filter((x) => x.status === "Pending" || x.status === "Review").length,
    approved: expenses.filter((x) => x.status === "Approved").length,
    rejected: expenses.filter((x) => x.status === "Rejected").length,
  }), [expenses]);



  const todaysAttendance = useMemo(() => {
    const today = new Date().toDateString();
    return attendance.find((x) => x.employeeName === profileName && new Date(x.workDate).toDateString() === today) ?? null;
  }, [attendance, profileName]);

  const attendanceStatus = useMemo(() => ({
    today: attendance.filter((x) => new Date(x.workDate).toDateString() === new Date().toDateString()).length,
    active: attendance.filter((x) => new Date(x.workDate).toDateString() === new Date().toDateString() && !x.clockOut).length,
    totalHours: attendance.reduce((sum, x) => sum + Number(x.totalHours || 0), 0),
  }), [attendance]);

  const resetEmployeeForm = useCallback(() => {
    setEditingEmployeeId(null);
    setEmployeeForm(emptyEmployeeForm);
  }, []);

  const saveEmployee = useCallback(async () => {
    if (!employeeForm.name || !employeeForm.role || !employeeForm.department) return notify("Name, role and department are required.");
    try {
      if (editingEmployeeId) await workflowApi.updateEmployee(editingEmployeeId, employeeForm);
      else await workflowApi.addEmployee(employeeForm);
      resetEmployeeForm();
      await loadData();
      notify(editingEmployeeId ? "Employee updated." : "Employee added.");
    } catch (error) {
      console.error(error);
      notify("Could not save employee. Check backend.");
    }
  }, [editingEmployeeId, employeeForm, loadData, notify, resetEmployeeForm]);

  const startEditEmployee = useCallback((employee: Employee) => {
    setEditingEmployeeId(employee.id);
    setEmployeeForm({ name: employee.name, role: employee.role, department: employee.department, country: employee.country, status: employee.status });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const deleteEmployee = useCallback(async (id: number) => {
    if (!window.confirm("Delete this employee?")) return;
    try {
      await workflowApi.deleteEmployee(id);
      await loadData();
      notify("Employee deleted.");
    } catch (error) {
      console.error(error);
      notify("Could not delete employee. Check backend.");
    }
  }, [loadData, notify]);

  const applyLeave = useCallback(async () => {
    if (!leaveForm.fromDate || !leaveForm.toDate) return notify("Choose leave dates.");
    try {
      await workflowApi.applyLeave({ ...leaveForm, employeeName: profileName });
      setLeaveForm({ employeeName: profileName, leaveType: "Casual", fromDate: "", toDate: "" });
      await loadData();
      notify("Leave request submitted.");
    } catch (error) {
      console.error(error);
      notify("Could not submit leave.");
    }
  }, [leaveForm, loadData, notify, profileName]);

  const submitExpense = useCallback(async () => {
    if (!expenseForm.amount) return notify("Enter expense amount.");
    try {
      await workflowApi.submitExpense({ ...expenseForm, employeeName: profileName, amount: Number(expenseForm.amount) });
      setExpenseForm({ employeeName: profileName, category: "Travel", amount: "", currency: "INR" });
      await loadData();
      notify("Expense submitted.");
    } catch (error) {
      console.error(error);
      notify("Could not submit expense.");
    }
  }, [expenseForm, loadData, notify, profileName]);

  const decideLeave = useCallback(async (id: number, status: string) => {
    try {
      await workflowApi.decideLeave(id, status);
      await loadData();
      notify(`Leave ${status.toLowerCase()}.`);
    } catch (error) {
      console.error(error);
      notify("Could not update leave request.");
    }
  }, [loadData, notify]);

  const decideExpense = useCallback(async (id: number, status: string) => {
    try {
      await workflowApi.decideExpense(id, status);
      await loadData();
      notify(`Expense ${status.toLowerCase()}.`);
    } catch (error) {
      console.error(error);
      notify("Could not update expense request.");
    }
  }, [loadData, notify]);

  const createAnnouncement = useCallback(async () => {
    if (!announcementForm.title || !announcementForm.message) return notify("Title and message required.");
    try {
      await workflowApi.createAnnouncement(announcementForm);
      setAnnouncementForm({ title: "", message: "" });
      await loadData();
      notify("Announcement published.");
    } catch (error) {
      console.error(error);
      notify("Could not publish announcement.");
    }
  }, [announcementForm, loadData, notify]);

  const acknowledgeAnnouncement = useCallback(async (id: number) => {
    try {
      await workflowApi.acknowledgeAnnouncement(id);
      await loadData();
      notify("Announcement acknowledged.");
    } catch (error) {
      console.error(error);
      notify("Could not acknowledge announcement.");
    }
  }, [loadData, notify]);



  const clockIn = useCallback(async () => {
    try {
      await workflowApi.clockIn({ employeeName: profileName, method: attendanceMethod, location: attendanceLocation });
      await loadData();
      notify("Clock-in recorded.");
    } catch (error) {
      console.error(error);
      notify("Could not clock in.");
    }
  }, [attendanceLocation, attendanceMethod, loadData, notify, profileName]);

  const clockOut = useCallback(async () => {
    try {
      await workflowApi.clockOut({ employeeName: profileName, method: attendanceMethod, location: attendanceLocation });
      await loadData();
      notify("Clock-out recorded.");
    } catch (error) {
      console.error(error);
      notify("No active clock-in found for today.");
    }
  }, [attendanceLocation, attendanceMethod, loadData, notify, profileName]);

  const askCopilot = useCallback(async () => {
    if (!copilotPrompt.trim()) return;
    try {
      const data = await workflowApi.copilot(copilotPrompt, role);
      setCopilotReply(data.reply ?? "Copilot response generated successfully.");
    } catch (error) {
      console.error(error);
      notify("Could not reach Copilot API.");
    }
  }, [copilotPrompt, notify, role]);

  return {
    employees,
    leaves,
    expenses,
    announcements,
    payroll,
    training,
    candidates,
    activity,
    attendance,
    analytics,
    loading,
    toast,
    leaveStatus,
    expenseStatus,
    todaysAttendance,
    attendanceStatus,
    attendanceLocation,
    setAttendanceLocation,
    attendanceMethod,
    setAttendanceMethod,
    leaveForm,
    setLeaveForm,
    expenseForm,
    setExpenseForm,
    announcementForm,
    setAnnouncementForm,
    employeeForm,
    setEmployeeForm,
    editingEmployeeId,
    copilotPrompt,
    setCopilotPrompt,
    copilotReply,
    loadData,
    saveEmployee,
    startEditEmployee,
    deleteEmployee,
    resetEmployeeForm,
    applyLeave,
    submitExpense,
    decideLeave,
    decideExpense,
    createAnnouncement,
    acknowledgeAnnouncement,
    clockIn,
    clockOut,
    askCopilot,
  };
}
