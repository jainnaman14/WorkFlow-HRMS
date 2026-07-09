import { Role } from "@/lib/workflowData";
import { Expense, ExpenseForm } from "@/lib/api";
import { Avatar, Panel, StatusPill, TextInput } from "@/components/UI";

export function Expenses({ darkMode, role, expenses, expenseForm, setExpenseForm, submitExpense, decideExpense }: {
  darkMode: boolean;
  role: Role;
  expenses: Expense[];
  expenseForm: ExpenseForm;
  setExpenseForm: (form: ExpenseForm) => void;
  submitExpense: () => void;
  decideExpense: (id: number, status: string) => void;
}) {
  return (
    <Panel darkMode={darkMode} title={role === "Employee" ? "Submit Expense" : "Expense Approvals"}>
      {role === "Employee" && (
        <div className={`mb-5 rounded-[1.25rem] p-5 ${darkMode ? "bg-slate-800" : "bg-orange-50"}`}>
          <h4 className={`font-black ${darkMode ? "text-white" : "text-orange-950"}`}>Submit Expense</h4>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <TextInput darkMode={darkMode} tone="orange" value={expenseForm.category} onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })} placeholder="Category" />
            <TextInput darkMode={darkMode} tone="orange" type="number" value={expenseForm.amount} onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })} placeholder="Amount" />
            <TextInput darkMode={darkMode} tone="orange" value={expenseForm.currency} onChange={(e) => setExpenseForm({ ...expenseForm, currency: e.target.value })} placeholder="Currency" />
          </div>
          <button onClick={submitExpense} className="mt-4 rounded-xl bg-orange-600 px-4 py-2 text-sm font-black text-white">Submit Expense</button>
        </div>
      )}
      <div className="grid gap-4">
        {expenses.map((expense) => (
          <div key={expense.id} className={`rounded-[1.25rem] border p-5 shadow-sm ${darkMode ? "border-slate-700 bg-slate-800 text-white" : "border-slate-200 bg-white text-slate-950"}`}>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3">
                <Avatar name={expense.employeeName} />
                <div>
                  <p className="font-black">{expense.employeeName}</p>
                  <p className={`text-sm font-semibold ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{expense.category}</p>
                  <p className="text-sm font-black">{expense.currency} {expense.amount}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusPill status={expense.status} />
                {(role === "Manager" || role === "HR" || role === "Admin") && (
                  <>
                    <button onClick={() => decideExpense(expense.id, "Approved")} className="rounded-xl bg-emerald-600 px-3 py-2 text-xs font-black text-white">Approve</button>
                    <button onClick={() => decideExpense(expense.id, "Rejected")} className="rounded-xl bg-rose-600 px-3 py-2 text-xs font-black text-white">Reject</button>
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
