import { Role } from "@/lib/workflowData";
import { Announcement, AnnouncementForm } from "@/lib/api";
import { Panel, TextArea, TextInput } from "@/components/UI";

export function Announcements({ darkMode, role, announcements, announcementForm, setAnnouncementForm, createAnnouncement, acknowledgeAnnouncement }: {
  darkMode: boolean;
  role: Role;
  announcements: Announcement[];
  announcementForm: AnnouncementForm;
  setAnnouncementForm: (form: AnnouncementForm) => void;
  createAnnouncement: () => void;
  acknowledgeAnnouncement: (id: number) => void;
}) {
  return (
    <Panel darkMode={darkMode} title="Announcements">
      {role === "HR" && (
        <div className={`mb-5 rounded-[1.25rem] p-5 ${darkMode ? "bg-slate-800" : "bg-blue-50"}`}>
          <h4 className={`font-black ${darkMode ? "text-white" : "text-blue-950"}`}>Create Announcement</h4>
          <div className="mt-4 grid gap-3">
            <TextInput darkMode={darkMode} tone="blue" value={announcementForm.title} onChange={(e) => setAnnouncementForm({ ...announcementForm, title: e.target.value })} placeholder="Announcement title" />
            <TextArea darkMode={darkMode} tone="blue" value={announcementForm.message} onChange={(e) => setAnnouncementForm({ ...announcementForm, message: e.target.value })} placeholder="Announcement message" />
          </div>
          <button onClick={createAnnouncement} className="mt-4 rounded-xl bg-blue-600 px-4 py-2 text-sm font-black text-white">Publish Announcement</button>
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        {announcements.map((item) => (
          <div key={item.id} className={`rounded-[1.25rem] border p-5 ${darkMode ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-gradient-to-br from-white to-indigo-50"}`}>
            <div className="text-4xl">📣</div>
            <h4 className={`mt-3 font-black ${darkMode ? "text-white" : "text-slate-950"}`}>{item.title}</h4>
            <p className={`mt-2 text-sm leading-6 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>{item.message}</p>
            <p className={`mt-3 text-xs font-black ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{item.acknowledged ? "Acknowledged" : "Pending acknowledgement"}</p>
            {!item.acknowledged && <button onClick={() => acknowledgeAnnouncement(item.id)} className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-black text-white">Acknowledge</button>}
          </div>
        ))}
      </div>
    </Panel>
  );
}
