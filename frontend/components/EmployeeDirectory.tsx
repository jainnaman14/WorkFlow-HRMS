import { Role } from "@/lib/workflowData";
import { Employee, EmployeeForm } from "@/lib/api";
import { emptyEmployeeForm } from "@/hooks/useWorkflow";
import { Avatar, Panel, TextInput } from "@/components/UI";

export function EmployeeDirectory({ darkMode, role, activeModule, employees, employeeForm, editingEmployeeId, setEmployeeForm, saveEmployee, startEditEmployee, deleteEmployee, resetEmployeeForm }: {
  darkMode: boolean;
  role: Role;
  activeModule: string;
  employees: Employee[];
  employeeForm: EmployeeForm;
  editingEmployeeId: number | null;
  setEmployeeForm: (form: EmployeeForm) => void;
  saveEmployee: () => void;
  startEditEmployee: (employee: Employee) => void;
  deleteEmployee: (id: number) => void;
  resetEmployeeForm: () => void;
}) {
  return (
    <Panel darkMode={darkMode} title={activeModule === "Employees" ? "Employee Directory" : "Team Overview"} action={role === "HR" || role === "Admin" ? "CRUD" : "Live"}>
      <div className="space-y-5">
        {(role === "HR" || role === "Admin") && (
          <div className={`rounded-[1.25rem] p-5 ${darkMode ? "bg-slate-800" : "bg-indigo-50"}`}>
            <h4 className={`text-lg font-black ${darkMode ? "text-white" : "text-indigo-950"}`}>{editingEmployeeId ? "Edit Employee" : "Add Employee"}</h4>
            <div className="mt-4 grid gap-3 md:grid-cols-5">
              <TextInput darkMode={darkMode} value={employeeForm.name} onChange={(e) => setEmployeeForm({ ...employeeForm, name: e.target.value })} placeholder="Name" />
              <TextInput darkMode={darkMode} value={employeeForm.role} onChange={(e) => setEmployeeForm({ ...employeeForm, role: e.target.value })} placeholder="Role" />
              <TextInput darkMode={darkMode} value={employeeForm.department} onChange={(e) => setEmployeeForm({ ...employeeForm, department: e.target.value })} placeholder="Department" />
              <TextInput darkMode={darkMode} value={employeeForm.country} onChange={(e) => setEmployeeForm({ ...employeeForm, country: e.target.value })} placeholder="Country" />
              <select value={employeeForm.status} onChange={(e) => setEmployeeForm({ ...employeeForm, status: e.target.value })} className={`rounded-xl border p-3 text-sm outline-none ${darkMode ? "border-slate-700 bg-slate-900 text-white" : "border-indigo-100 bg-white text-slate-950"}`}>
                <option>Active</option>
                <option>Onboarding</option>
                <option>Inactive</option>
              </select>
            </div>
            <div className="mt-4 flex gap-2">
              <button onClick={saveEmployee} className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-black text-white">{editingEmployeeId ? "Update Employee" : "Add Employee"}</button>
              {editingEmployeeId && <button onClick={resetEmployeeForm} className={`rounded-xl px-4 py-2 text-sm font-black ring-1 ${darkMode ? "bg-slate-900 text-white ring-slate-700" : "bg-white text-slate-700 ring-slate-200"}`}>Cancel</button>}
              {!editingEmployeeId && <button onClick={() => setEmployeeForm(emptyEmployeeForm)} className={`rounded-xl px-4 py-2 text-sm font-black ring-1 ${darkMode ? "bg-slate-900 text-white ring-slate-700" : "bg-white text-slate-700 ring-slate-200"}`}>Clear</button>}
            </div>
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {employees.map((person) => (
            <div key={person.id} className={`rounded-[1.25rem] border p-5 shadow-sm ${darkMode ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-gradient-to-br from-white to-slate-50"}`}>
              <div className="flex items-center gap-3">
                <Avatar name={person.name} size="lg" />
                <div>
                  <p className={`font-black ${darkMode ? "text-white" : "text-slate-950"}`}>{person.name}</p>
                  <p className={`text-sm font-semibold ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{person.role}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2 text-xs font-black">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">{person.department}</span>
                <span className="rounded-full bg-violet-50 px-3 py-1 text-violet-700">{person.country}</span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">{person.status}</span>
              </div>
              {(role === "HR" || role === "Admin") && (
                <div className="mt-4 flex gap-2">
                  <button onClick={() => startEditEmployee(person)} className="flex-1 rounded-xl bg-slate-900 px-3 py-2 text-xs font-black text-white">Edit</button>
                  <button onClick={() => deleteEmployee(person.id)} className="flex-1 rounded-xl bg-rose-600 px-3 py-2 text-xs font-black text-white">Delete</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}
