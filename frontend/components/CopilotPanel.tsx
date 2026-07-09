import { Panel } from "@/components/UI";

export function CopilotPanel({ darkMode, copilotPrompt, setCopilotPrompt, copilotReply, askCopilot }: { darkMode: boolean; copilotPrompt: string; setCopilotPrompt: (value: string) => void; copilotReply: string; askCopilot: () => void }) {
  return (
    <Panel darkMode={darkMode} title="HR Copilot">
      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className={`text-sm font-semibold ${darkMode ? "text-slate-300" : "text-slate-600"}`}>Ask live questions about employees, leaves, expenses and announcements.</p>
          {copilotReply && <div className={`mt-3 rounded-2xl p-4 text-sm ${darkMode ? "bg-indigo-500/10 text-indigo-100" : "bg-indigo-50 text-slate-700"}`}>{copilotReply}</div>}
        </div>
        <div className="flex min-w-0 gap-2">
          <input value={copilotPrompt} onChange={(e) => setCopilotPrompt(e.target.value)} placeholder="Try: pending leaves" className={`min-w-0 rounded-2xl border px-4 py-3 text-sm outline-none focus:border-indigo-500 ${darkMode ? "border-slate-700 bg-slate-800 text-white placeholder:text-slate-500" : "border-slate-200 bg-white text-slate-950"}`} />
          <button onClick={askCopilot} className="rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-black text-white shadow-lg">✨ Ask</button>
        </div>
      </div>
    </Panel>
  );
}
