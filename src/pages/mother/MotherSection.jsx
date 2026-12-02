
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Heart, LayoutDashboard, CalendarDays, Users, FileText,
  Settings, LogOut, Menu, X, Bell, ChevronRight,
  Plus, Search, Clock, MapPin, Stethoscope, ShieldCheck,
  UserRound, Trash2, Edit3, Baby,
  Activity, ClipboardList,
  Mail, Phone, Save, Upload, CalendarCheck,
  BookOpen, Check, XCircle
} from "lucide-react";
import toast from "react-hot-toast";
import {
  addNotification,
  readNotifications,
  saveNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  deleteNotification,
} from "../../services/notifications";

const readData = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const saveData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const navItems = [
  { label: "Overview", path: "/mother/dashboard", icon: LayoutDashboard },
  { label: "Pregnancy Tracker", path: "/mother/tracker", icon: Heart },
  { label: "Appointments", path: "/mother/appointments", icon: CalendarDays },
  { label: "My Doctors", path: "/mother/doctors", icon: Users },
  { label: "Medical Records", path: "/mother/records", icon: FileText },
  { label: "Profile", path: "/mother/profile", icon: UserRound },
  { label: "Settings", path: "/mother/settings", icon: Settings },
];

function MotherLayout({ title, subtitle, children }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState(readNotifications);

  useEffect(() => {
    const refresh = () => setNotifications(readNotifications());
    window.addEventListener("mother-notifications-updated", refresh);
    return () =>
      window.removeEventListener("mother-notifications-updated", refresh);
  }, []);

  const name = localStorage.getItem("motherName") || "Sarah";
  const activePath = window.location.pathname;

  const logout = () => {
    localStorage.removeItem("motherName");
    localStorage.removeItem("motherEmail");
    localStorage.removeItem("motherSession");
    toast.success("Logged out successfully.");
    navigate("/mother/login");
  };

  return (
    <div className="min-h-screen bg-[#F7F9F6] text-[#263B32]">
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[#E8EEE8] bg-white transition-transform duration-300 lg:translate-x-0 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}>
        <div className="flex h-[85px] items-center justify-between border-b border-gray-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#174C3A] text-white">
              <Heart size={23} fill="currentColor" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#174C3A]">Pregnant Care</h2>
              <p className="text-[9px] tracking-[2px] text-gray-400">MATERNAL HEALTH</p>
            </div>
          </div>
          <button onClick={() => setOpen(false)} className="lg:hidden">
            <X size={21} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-8">
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            Main Menu
          </p>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activePath === item.path;

              return (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition ${
                    active
                      ? "bg-[#174C3A] text-white shadow-lg"
                      : "text-gray-500 hover:bg-[#F1F6F2] hover:text-[#174C3A]"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                  {active && <ChevronRight size={16} className="ml-auto" />}
                </button>
              );
            })}
          </nav>

          <div className="mt-10 rounded-2xl bg-[#F1F6F2] p-4">
            <Heart size={19} className="mb-3 text-[#174C3A]" />
            <p className="text-xs font-bold text-[#174C3A]">We're here for you</p>
            <p className="mt-2 text-xs leading-5 text-gray-500">
              Your pregnancy journey matters. Stay connected with your care team.
            </p>
            <a href="mailto:support@pregnantcare.com"
              className="mt-3 block text-xs font-bold text-[#174C3A]">
              Contact Support →
            </a>
          </div>
        </div>

        <button onClick={logout}
          className="m-5 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50">
          <LogOut size={19} /> Log Out
        </button>
      </aside>

      <main className="min-h-screen lg:ml-[270px]">
        <header className="sticky top-0 z-30 flex h-[85px] items-center justify-between border-b border-[#E8EEE8] bg-white/95 px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button onClick={() => setOpen(true)} className="lg:hidden">
              <Menu size={23} className="text-[#174C3A]" />
            </button>
            <div>
              <h1 className="text-sm font-bold sm:text-base">{title}</h1>
              <p className="hidden text-xs text-gray-400 sm:block">{subtitle}</p>
            </div>
          </div>

          <div className="relative flex items-center gap-3">
            <div className="relative">
              <button onClick={() => setNotificationsOpen((open) => !open)}
                className="relative rounded-xl border border-gray-100 p-2.5 text-gray-500">
                <Bell size={19} />
                {notifications.some((item) => !item.read) && (
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 top-14 z-[60] w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[#E8EEE8] bg-white shadow-2xl">
                  <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4">
                    <h3 className="text-sm font-bold text-[#263B32]">Notifications</h3>
                    {notifications.some((item) => !item.read) && (
                      <button
                        onClick={() => {
                          const next = markAllNotificationsRead();
                          saveNotifications(next);
                          setNotifications(next);
                        }}
                        className="text-xs font-bold text-[#174C3A]"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-[420px] overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="px-5 py-10 text-center">
                        <Bell size={28} className="mx-auto text-gray-300" />
                        <p className="mt-3 text-sm font-bold text-gray-700">You’re all caught up</p>
                        <p className="mt-1 text-xs text-gray-400">New account activity will appear here.</p>
                      </div>
                    ) : notifications.map((item) => (
                      <div key={item.id} className={`border-b border-gray-100 px-4 py-4 ${item.read ? "bg-white" : "bg-[#F4F8F4]"}`}>
                        <button
                          onClick={() => {
                            const next = markNotificationRead(item.id);
                            saveNotifications(next);
                            setNotifications(next);
                            if (item.link) navigate(item.link);
                            setNotificationsOpen(false);
                          }}
                          className="block w-full text-left"
                        >
                          <p className="text-xs font-bold text-[#263B32]">{item.title}</p>
                          <p className="mt-1 text-xs leading-5 text-gray-500">{item.message}</p>
                          <p className="mt-2 text-[10px] text-gray-400">
                            {new Date(item.createdAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}
                          </p>
                        </button>
                        <button
                          onClick={() => {
                            const next = deleteNotification(item.id);
                            saveNotifications(next);
                            setNotifications(next);
                          }}
                          className="mt-2 text-[10px] font-bold text-red-500"
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-gray-50">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DDECE2] font-bold text-[#174C3A]">
                {name.charAt(0).toUpperCase()}
              </div>
              <span className="hidden text-sm font-semibold sm:block">{name}</span>
              <ChevronRight size={15} className="hidden text-gray-400 sm:block" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-14 z-50 w-48 rounded-xl border bg-white p-2 shadow-xl">
                <button onClick={() => navigate("/mother/profile")}
                  className="flex w-full items-center gap-2 rounded-lg p-3 text-sm hover:bg-gray-50">
                  <UserRound size={17} /> My Profile
                </button>
                <button onClick={logout}
                  className="flex w-full items-center gap-2 rounded-lg p-3 text-sm text-red-500 hover:bg-red-50">
                  <LogOut size={17} /> Log Out
                </button>
              </div>
            )}
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] space-y-7 px-4 py-7 sm:px-8 lg:px-10 lg:py-9">
          {children}
          <footer className="flex flex-col justify-between gap-2 border-t border-[#E8EEE8] py-6 text-xs text-gray-400 sm:flex-row">
            <p>© 2026 Pregnant Care. All rights reserved.</p>
            <p>Made with care for every mother.</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        {eyebrow && (
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#8A9D8F]">
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl font-bold tracking-tight text-[#174C3A] sm:text-3xl">
          {title}
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
          {description}
        </p>
      </div>
      {action}
    </div>
  );
}

function Panel({ title, subtitle, children, action }) {
  return (
    <section className="rounded-2xl border border-[#E8EEE8] bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-[#263B32]">{title}</h3>
          {subtitle && <p className="mt-1 text-xs text-gray-400">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function EmptyState({ icon: Icon, title, description }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFF5EF] text-[#36845D]">
        <Icon size={26} />
      </div>
      <h3 className="font-bold text-[#263B32]">{title}</h3>
      <p className="mt-2 max-w-sm text-xs leading-5 text-gray-400">{description}</p>
    </div>
  );
}

/* 1. PREGNANCY TRACKER */

export function PregnancyTracker() {
  const initial = readData("pregnancyDetails", {
    weeks: "",
    days: "0",
    dueDate: "",
    lastPeriod: "",
    notes: "",
  });

  const [details, setDetails] = useState(initial);
  const [journal, setJournal] = useState(readData("pregnancyJournal", []));
  const [journalText, setJournalText] = useState("");
  const [editing, setEditing] = useState(false);

  const update = (field, value) => {
    setDetails((old) => ({ ...old, [field]: value }));
  };

  const saveDetails = (e) => {
    e.preventDefault();
    saveData("pregnancyDetails", details);
    addNotification({
      title: "Pregnancy details updated",
      message: "Your pregnancy information has been saved.",
      link: "/mother/tracker",
      type: "pregnancy",
    });
    setEditing(false);
    toast.success("Pregnancy information saved.");
  };

  const addJournal = (e) => {
    e.preventDefault();
    if (!journalText.trim()) return;

    const next = [
      { id: Date.now(), text: journalText.trim(), date: new Date().toLocaleDateString() },
      ...journal,
    ];

    setJournal(next);
    saveData("pregnancyJournal", next);
    setJournalText("");
    addNotification({
      title: "Journal entry added",
      message: "A new pregnancy journal entry was saved.",
      link: "/mother/tracker",
      type: "pregnancy",
    });
    toast.success("Journal entry added.");
  };

  const deleteJournal = (id) => {
    const next = journal.filter((item) => item.id !== id);
    setJournal(next);
    saveData("pregnancyJournal", next);
    toast.success("Journal entry deleted.");
  };

  const weeks = Number(details.weeks);
  const progress = Number.isFinite(weeks) && weeks >= 0 && weeks <= 42
    ? Math.round((weeks / 40) * 100)
    : 0;

  return (
    <MotherLayout title="Pregnancy Tracker" subtitle="Follow your pregnancy journey">
      <PageHeading
        eyebrow="Your journey, one week at a time"
        title="Pregnancy Tracker"
        description="Keep your pregnancy information organised and record memorable moments along the way."
        action={
          <button onClick={() => setEditing(!editing)}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#174C3A] px-5 py-3 text-sm font-bold text-white hover:bg-[#103B2D]">
            <Edit3 size={17} /> {editing ? "Close Editor" : "Update Details"}
          </button>
        }
      />

      <section className="relative overflow-hidden rounded-[25px] bg-[#174C3A] p-6 text-white sm:p-9">
        <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border-[35px] border-white/[0.05]" />
        <div className="relative grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs text-[#D7E8D9]">
              <Baby size={16} /> Pregnancy overview
            </span>
            <h2 className="mt-5 text-3xl font-bold">
              Every little step matters.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/65">
              Your pregnancy information is stored locally in this browser for this demonstration.
            </p>
            <div className="mt-7 flex flex-wrap gap-8">
              <div>
                <p className="text-xs text-white/55">Estimated due date</p>
                <p className="mt-1 font-bold">{details.dueDate || "Not provided"}</p>
              </div>
              <div>
                <p className="text-xs text-white/55">Pregnancy stage</p>
                <p className="mt-1 font-bold">
                  {weeks ? (weeks <= 13 ? "First trimester" : weeks <= 27 ? "Second trimester" : "Third trimester") : "Not set"}
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="flex h-48 w-48 flex-col items-center justify-center rounded-full border-[12px] border-white/15 bg-white/[0.08] text-center">
              <Heart size={25} className="mb-2 text-[#E4C48E]" />
              <p className="text-4xl font-bold">{details.weeks || "--"}</p>
              <p className="mt-1 text-sm text-white/70">Weeks pregnant</p>
              <p className="mt-2 text-xs text-white/50">{details.weeks ? `${progress}% of 40 weeks` : "Add your details"}</p>
            </div>
          </div>
        </div>
      </section>

      {editing && (
        <Panel title="Pregnancy Information" subtitle="Enter information provided to you by your healthcare professional.">
          <form onSubmit={saveDetails} className="grid gap-5 sm:grid-cols-2">
            <label className="text-xs font-semibold text-gray-600">
              Current pregnancy week
              <input type="number" min="1" max="42" value={details.weeks}
                onChange={(e) => update("weeks", e.target.value)}
                placeholder="e.g. 12" className="mt-2 w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#174C3A]" />
            </label>
            <label className="text-xs font-semibold text-gray-600">
              Days into current week
              <select value={details.days} onChange={(e) => update("days", e.target.value)}
                className="mt-2 w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#174C3A]">
                {[0,1,2,3,4,5,6].map((d) => <option key={d} value={d}>{d} days</option>)}
              </select>
            </label>
            <label className="text-xs font-semibold text-gray-600">
              Estimated due date
              <input type="date" value={details.dueDate}
                onChange={(e) => update("dueDate", e.target.value)}
                className="mt-2 w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#174C3A]" />
            </label>
            <label className="text-xs font-semibold text-gray-600">
              Last menstrual period (optional)
              <input type="date" value={details.lastPeriod}
                onChange={(e) => update("lastPeriod", e.target.value)}
                className="mt-2 w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#174C3A]" />
            </label>
            <div className="sm:col-span-2">
              <button className="flex items-center gap-2 rounded-xl bg-[#174C3A] px-6 py-3 text-sm font-bold text-white">
                <Save size={17} /> Save Information
              </button>
            </div>
          </form>
        </Panel>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Pregnancy Milestones" subtitle="A general overview of pregnancy stages">
          <div className="space-y-5">
            {[
              ["First trimester", "Weeks 1–13", 13],
              ["Second trimester", "Weeks 14–27", 27],
              ["Third trimester", "Weeks 28–40", 40],
            ].map(([name, range, end], i) => {
              const complete = weeks >= end;
              const current = weeks > (i === 0 ? 0 : i === 1 ? 13 : 27) && weeks < end;
              return (
                <div key={name} className="flex items-center gap-4">
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${complete ? "bg-[#E7F3E9] text-[#36845D]" : "bg-[#F1F5F1] text-gray-400"}`}>
                    {complete ? <Check size={20} /> : <Baby size={20} />}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between gap-2">
                      <p className="text-sm font-bold">{name}</p>
                      <span className="text-[10px] text-gray-400">{range}</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-100">
                      <div className="h-full rounded-full bg-[#36845D]" style={{ width: `${Math.min(100, Math.max(0, (weeks / end) * 100))}%` }} />
                    </div>
                    {current && <p className="mt-1 text-[10px] font-semibold text-[#36845D]">Current stage (based on entered week)</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>

        <Panel title="Pregnancy Journal" subtitle="Record thoughts, questions and special moments">
          <form onSubmit={addJournal}>
            <textarea value={journalText} onChange={(e) => setJournalText(e.target.value)}
              rows={3} placeholder="Write a journal entry..."
              className="w-full resize-none rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#174C3A]" />
            <button className="mt-3 flex items-center gap-2 rounded-xl bg-[#174C3A] px-4 py-3 text-xs font-bold text-white">
              <Plus size={16} /> Add Journal Entry
            </button>
          </form>

          <div className="mt-5 space-y-3">
            {journal.length === 0 ? (
              <EmptyState icon={BookOpen} title="No journal entries yet" description="Your personal notes will appear here." />
            ) : journal.map((entry) => (
              <div key={entry.id} className="flex items-start justify-between gap-3 rounded-xl bg-[#F5F8F5] p-3">
                <div>
                  <p className="text-sm leading-5">{entry.text}</p>
                  <p className="mt-2 text-[10px] text-gray-400">{entry.date}</p>
                </div>
                <button onClick={() => deleteJournal(entry.id)} className="text-red-400 hover:text-red-600">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="rounded-2xl border border-[#E8EEE8] bg-[#F0F5EF] p-5 text-xs leading-6 text-gray-600">
        <strong className="text-[#174C3A]">Health information:</strong> Pregnancy weeks and milestones are for personal organisation only. They are not a medical assessment. Confirm pregnancy dates and any concerns with your healthcare professional.
      </div>
    </MotherLayout>
  );
}

/* 2. APPOINTMENTS MANAGEMENT */

export function MotherAppointments() {
  const [items, setItems] = useState(readData("motherAppointments", []));
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All");
  const [form, setForm] = useState({
    doctor: "", type: "Antenatal Checkup", date: "", time: "", notes: ""
  });

  const updateForm = (field, value) => setForm((old) => ({ ...old, [field]: value }));

  const addAppointment = (e) => {
    e.preventDefault();

    if (!form.doctor || !form.date || !form.time) {
      toast.error("Please complete the required fields.");
      return;
    }

    if (form.date < new Date().toLocaleDateString("en-CA")) {
      toast.error("Please choose a future date.");
      return;
    }

    const appointmentId = Date.now();
    const next = [
      ...items,
      { ...form, id: appointmentId, status: "Pending" },
    ];

    setItems(next);
    saveData("motherAppointments", next);
    const sharedAppointments = readData("pregnantCareAppointments", []);
    const sharedAppointment = {
      id: `APT-MOTHER-${appointmentId}`,
      patientId: "MOTHER-DEMO",
      patientName: localStorage.getItem("motherName") || "Mother",
      date: form.date,
      time: form.time,
      type: form.type,
      mode: "Demo",
      status: "pending",
      notes: form.notes || "Mother appointment request.",
      createdAt: new Date().toISOString(),
    };
    saveData("pregnantCareAppointments", [sharedAppointment, ...sharedAppointments]);
    window.dispatchEvent(new CustomEvent("pregnantCareDataUpdated"));
    addNotification({
      title: "Appointment request saved",
      message: `${form.type} with ${form.doctor} on ${form.date} at ${form.time}.`,
      link: "/mother/appointments",
      type: "appointment",
    });
    setForm({ doctor: "", type: "Antenatal Checkup", date: "", time: "", notes: "" });
    setShowForm(false);
    toast.success("Appointment added locally.");
  };

  const cancelAppointment = (id) => {
    const next = items.map((item) =>
      item.id === id ? { ...item, status: "Cancelled" } : item
    );
    setItems(next);
    saveData("motherAppointments", next);
    const sharedAppointments = readData("pregnantCareAppointments", []);
    saveData(
      "pregnantCareAppointments",
      sharedAppointments.map((item) =>
        item.id === `APT-MOTHER-${id}`
          ? { ...item, status: "cancelled", updatedAt: new Date().toISOString() }
          : item
      )
    );
    window.dispatchEvent(new CustomEvent("pregnantCareDataUpdated"));
    addNotification({
      title: "Appointment cancelled",
      message: "One of your appointment requests has been cancelled.",
      link: "/mother/appointments",
      type: "appointment",
    });
    toast.success("Appointment cancelled.");
  };

  const filtered = items.filter((item) =>
    filter === "All" ? true : item.status === filter
  );

  return (
    <MotherLayout title="Appointments" subtitle="Manage your healthcare visits">
      <PageHeading
        eyebrow="Stay organised"
        title="Appointments"
        description="Create and manage your appointment requests. These are local demonstration records, not confirmed clinic bookings."
        action={
          <button onClick={() => setShowForm(!showForm)}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#174C3A] px-5 py-3 text-sm font-bold text-white">
            <Plus size={17} /> New Appointment
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["Total appointments", items.length, CalendarDays],
          ["Pending requests", items.filter((a) => a.status === "Pending").length, Clock],
          ["Cancelled", items.filter((a) => a.status === "Cancelled").length, XCircle],
        ].map(([label, value, Icon]) => (
          <div key={label} className="rounded-2xl border border-[#E8EEE8] bg-white p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3EC] text-[#36845D]">
              <Icon size={21} />
            </div>
            <p className="mt-4 text-xs text-gray-400">{label}</p>
            <p className="mt-1 text-2xl font-bold text-[#174C3A]">{value}</p>
          </div>
        ))}
      </div>

      {showForm && (
        <Panel title="Request an Appointment" subtitle="Fill in your preferred appointment details.">
          <form onSubmit={addAppointment} className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-semibold text-gray-600">
              Doctor or clinic name *
              <input value={form.doctor} onChange={(e) => updateForm("doctor", e.target.value)}
                placeholder="Enter doctor or clinic" required
                className="mt-2 w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#174C3A]" />
            </label>
            <label className="text-xs font-semibold text-gray-600">
              Appointment type
              <select value={form.type} onChange={(e) => updateForm("type", e.target.value)}
                className="mt-2 w-full rounded-xl border border-gray-200 p-3 text-sm outline-none">
                <option>Antenatal Checkup</option>
                <option>General Consultation</option>
                <option>Ultrasound Scan</option>
                <option>Laboratory Visit</option>
                <option>Follow-up Visit</option>
              </select>
            </label>
            <label className="text-xs font-semibold text-gray-600">
              Preferred date *
              <input type="date" min={new Date().toLocaleDateString("en-CA")}
                value={form.date} onChange={(e) => updateForm("date", e.target.value)} required
                className="mt-2 w-full rounded-xl border border-gray-200 p-3 text-sm outline-none" />
            </label>
            <label className="text-xs font-semibold text-gray-600">
              Preferred time *
              <input type="time" value={form.time} onChange={(e) => updateForm("time", e.target.value)} required
                className="mt-2 w-full rounded-xl border border-gray-200 p-3 text-sm outline-none" />
            </label>
            <label className="text-xs font-semibold text-gray-600 sm:col-span-2">
              Additional notes
              <textarea rows={3} value={form.notes} onChange={(e) => updateForm("notes", e.target.value)}
                placeholder="Optional information..."
                className="mt-2 w-full rounded-xl border border-gray-200 p-3 text-sm outline-none" />
            </label>
            <div className="flex flex-wrap gap-3 sm:col-span-2">
              <button className="rounded-xl bg-[#174C3A] px-6 py-3 text-sm font-bold text-white">Save Request</button>
              <button type="button" onClick={() => setShowForm(false)}
                className="rounded-xl border px-6 py-3 text-sm font-semibold text-gray-500">Cancel</button>
            </div>
          </form>
        </Panel>
      )}

      <Panel title="Appointment List" subtitle="Your locally saved appointment requests"
        action={
          <select value={filter} onChange={(e) => setFilter(e.target.value)}
            className="rounded-lg border border-gray-200 p-2 text-xs outline-none">
            {["All", "Pending", "Cancelled"].map((v) => <option key={v}>{v}</option>)}
          </select>
        }>
        {filtered.length === 0 ? (
          <EmptyState icon={CalendarDays} title="No appointments found" description="Your appointment requests will appear here when you add one." />
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => (
              <div key={item.id} className="flex flex-col justify-between gap-4 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3EC] text-[#36845D]">
                    <CalendarCheck size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">{item.type}</h4>
                    <p className="mt-1 text-xs text-gray-500">{item.doctor}</p>
                    <p className="mt-2 text-xs text-gray-400">{item.date} · {item.time}</p>
                    {item.notes && <p className="mt-1 text-xs text-gray-400">{item.notes}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${item.status === "Pending" ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-500"}`}>
                    {item.status}
                  </span>
                  {item.status !== "Cancelled" && (
                    <button onClick={() => cancelAppointment(item.id)}
                      className="rounded-lg p-2 text-red-400 hover:bg-red-50" title="Cancel request">
                      <Trash2 size={17} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Panel>

      <div className="rounded-xl bg-[#F0F5EF] p-4 text-xs leading-5 text-gray-600">
        <strong className="text-[#174C3A]">Demo notice:</strong> Saving an appointment here does not contact a doctor or reserve a clinic time. Real booking confirmation will require a later service integration.
      </div>
    </MotherLayout>
  );
}

/* 3. MY DOCTORS */

const doctorDirectory = [
  { id: 1, name: "Dr. Sarah Johnson", specialty: "Obstetrician & Gynecologist", experience: "10 years experience", location: "Lagos", initials: "SJ", verified: true },
  { id: 2, name: "Dr. Michael Adams", specialty: "Maternal-Fetal Medicine", experience: "8 years experience", location: "Abuja", initials: "MA", verified: true },
  { id: 3, name: "Dr. Grace Williams", specialty: "Obstetrician", experience: "12 years experience", location: "Ibadan", initials: "GW", verified: true },
  { id: 4, name: "Dr. Daniel Brown", specialty: "Gynaecologist", experience: "7 years experience", location: "Lagos", initials: "DB", verified: true },
];

export function MotherDoctors() {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [connected, setConnected] = useState(readData("connectedDoctors", []));
  const [selected, setSelected] = useState(null);

  const filtered = doctorDirectory.filter((doctor) => {
    const matchesSearch = `${doctor.name} ${doctor.specialty} ${doctor.location}`
      .toLowerCase().includes(search.toLowerCase());
    const matchesSpecialty = specialty === "All" || doctor.specialty.includes(specialty);
    return matchesSearch && matchesSpecialty;
  });

  const toggleConnection = (id) => {
    const exists = connected.includes(id);
    const next = exists ? connected.filter((x) => x !== id) : [...connected, id];
    setConnected(next);
    saveData("connectedDoctors", next);
    const doctor = doctorDirectory.find((item) => item.id === id);
    if (!exists) {
      const requests = readData("pregnantCareRequests", []);
      const motherName = localStorage.getItem("motherName") || "Mother";
      const motherEmail = localStorage.getItem("motherEmail") || "mother@example.com";
      const request = {
        id: `REQ-MOTHER-${crypto.randomUUID()}`,
        patientId: "MOTHER-DEMO",
        patientName: motherName,
        patientEmail: motherEmail,
        requestedAt: new Date().toISOString().slice(0, 10),
        message: `I would like to connect with ${doctor?.name || "a doctor"} for maternity care.`,
        status: "pending",
      };
      saveData("pregnantCareRequests", [request, ...requests]);
      window.dispatchEvent(new CustomEvent("pregnantCareDataUpdated"));
    }
    addNotification({
      title: exists ? "Doctor removed" : "Doctor added",
      message: exists
        ? `${doctor?.name || "The doctor"} was removed from your list.`
        : `${doctor?.name || "A doctor"} was added to your local care team.`,
      link: "/mother/doctors",
      type: "doctor",
    });
    toast.success(exists ? "Doctor removed from your list." : "Doctor added to your local connection list.");
  };

  return (
    <MotherLayout title="My Doctors" subtitle="Discover and connect with healthcare professionals">
      <PageHeading
        eyebrow="Your care team"
        title="Find Your Doctor"
        description="Explore the sample doctor directory and manage your local list of preferred healthcare professionals."
      />

      <div className="rounded-2xl bg-[#174C3A] p-6 text-white sm:p-8">
        <div className="flex items-center gap-3">
          <Stethoscope size={26} className="text-[#E4C48E]" />
          <div>
            <h3 className="text-xl font-bold">The right care starts with connection.</h3>
            <p className="mt-1 text-xs text-white/65">Explore maternal healthcare professionals.</p>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by doctor, specialty or city..."
              className="w-full rounded-xl bg-white py-3.5 pl-11 pr-4 text-sm text-gray-700 outline-none" />
          </div>
          <select value={specialty} onChange={(e) => setSpecialty(e.target.value)}
            className="rounded-xl bg-white px-4 py-3.5 text-sm text-gray-700 outline-none">
            <option value="All">All specialties</option>
            <option value="Obstetrician">Obstetrician</option>
            <option value="Gynaecologist">Gynaecologist</option>
            <option value="Maternal">Maternal-Fetal Medicine</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-[#263B32]">Available Professionals</h3>
          <p className="mt-1 text-xs text-gray-400">{filtered.length} sample profiles found</p>
        </div>
        <span className="rounded-full bg-[#EAF3EC] px-3 py-2 text-xs font-semibold text-[#36845D]">
          {connected.length} in your list
        </span>
      </div>

      {filtered.length === 0 ? (
        <Panel title="Search Results">
          <EmptyState icon={Search} title="No doctors found" description="Try a different name, city or specialty." />
        </Panel>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((doctor) => (
            <div key={doctor.id} className="rounded-2xl border border-[#E8EEE8] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-start justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E5F0E7] text-xl font-bold text-[#174C3A]">
                  {doctor.initials}
                </div>
                <span className="flex items-center gap-1 rounded-full bg-[#EAF3EC] px-2.5 py-1.5 text-[10px] font-bold text-[#36845D]">
                  <ShieldCheck size={13} /> Demo profile
                </span>
              </div>
              <h3 className="mt-5 font-bold text-[#263B32]">{doctor.name}</h3>
              <p className="mt-1 text-xs text-[#36845D]">{doctor.specialty}</p>
              <div className="mt-4 space-y-2 text-xs text-gray-400">
                <p className="flex items-center gap-2"><Activity size={14} /> {doctor.experience}</p>
                <p className="flex items-center gap-2"><MapPin size={14} /> {doctor.location}</p>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2">
                <button onClick={() => setSelected(doctor)}
                  className="rounded-xl border border-[#174C3A] py-3 text-xs font-bold text-[#174C3A] hover:bg-[#F1F6F2]">
                  View Profile
                </button>
                <button onClick={() => toggleConnection(doctor.id)}
                  className={`rounded-xl py-3 text-xs font-bold ${connected.includes(doctor.id) ? "bg-[#EAF3EC] text-[#36845D]" : "bg-[#174C3A] text-white"}`}>
                  {connected.includes(doctor.id) ? "Connected" : "Connect"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Panel title="Your Connected Doctors" subtitle="Doctors saved in your local connection list">
        {connected.length === 0 ? (
          <EmptyState icon={Users} title="No connected doctors yet" description="Choose Connect on a doctor profile to add them here." />
        ) : (
          <div className="space-y-3">
            {doctorDirectory.filter((d) => connected.includes(d.id)).map((doctor) => (
              <div key={doctor.id} className="flex items-center justify-between gap-3 rounded-xl bg-[#F5F8F5] p-4">
                <div>
                  <p className="text-sm font-bold">{doctor.name}</p>
                  <p className="mt-1 text-xs text-gray-400">{doctor.specialty}</p>
                </div>
                <button onClick={() => toggleConnection(doctor.id)}
                  className="text-xs font-semibold text-red-500">Remove</button>
              </div>
            ))}
          </div>
        )}
      </Panel>

      {selected && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelected(null)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-[#174C3A]">Doctor Profile</h3>
              <button onClick={() => setSelected(null)}><X size={20} /></button>
            </div>
            <div className="my-6 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E5F0E7] text-xl font-bold text-[#174C3A]">{selected.initials}</div>
              <div>
                <h4 className="font-bold">{selected.name}</h4>
                <p className="mt-1 text-xs text-gray-500">{selected.specialty}</p>
              </div>
            </div>
            <p className="text-sm text-gray-500">{selected.experience}</p>
            <p className="mt-2 text-sm text-gray-500">{selected.location}</p>
            <p className="mt-5 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">
              This is sample directory information. The profile and verification status have not been checked against a real medical registry.
            </p>
            <button onClick={() => { toggleConnection(selected.id); setSelected(null); }}
              className="mt-5 w-full rounded-xl bg-[#174C3A] py-3 text-sm font-bold text-white">
              {connected.includes(selected.id) ? "Remove Connection" : "Connect with Doctor"}
            </button>
          </div>
        </div>
      )}
    </MotherLayout>
  );
}

/* 4. MEDICAL RECORDS */

export function MotherRecords() {
  const [records, setRecords] = useState(readData("motherRecords", []));
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const addRecord = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Please select a file smaller than 5 MB.");
      e.target.value = "";
      return;
    }

    const next = [
      ...records,
      {
        id: Date.now(),
        name: file.name,
        size: (file.size / 1024).toFixed(1) + " KB",
        type: file.type || "Unknown file type",
        category: "Other",
        date: new Date().toLocaleDateString(),
      },
    ];

    setRecords(next);
    saveData("motherRecords", next);
    addNotification({
      title: "Medical record added",
      message: `${file.name} was added to your record list.`,
      link: "/mother/records",
      type: "record",
    });
    toast.success("Record details saved locally.");
    e.target.value = "";
  };

  const removeRecord = (id) => {
    const next = records.filter((r) => r.id !== id);
    setRecords(next);
    saveData("motherRecords", next);
    toast.success("Record removed.");
  };

  const filtered = records.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || r.category === category)
  );

  return (
    <MotherLayout title="Medical Records" subtitle="Organise your healthcare documents">
      <PageHeading
        eyebrow="Your healthcare documents"
        title="Medical Records"
        description="Keep a local list of your medical documents and organise your records in one place."
        action={
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#174C3A] px-5 py-3 text-sm font-bold text-white hover:bg-[#103B2D]">
            <Upload size={17} /> Add Record
            <input type="file" accept=".pdf,.png,.jpg,.jpeg,.doc,.docx" className="hidden" onChange={addRecord} />
          </label>
        }
      />

      <div className="rounded-2xl border border-[#E8EEE8] bg-white p-5 sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search records..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-[#174C3A]" />
          </div>
          <select value={category} onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none">
            {["All", "Other", "Lab Test", "Scan", "Prescription", "Consultation"].map((v) => <option key={v}>{v}</option>)}
          </select>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ["Total records", records.length, FileText],
            ["Document types", new Set(records.map((r) => r.type)).size, ClipboardList],
            ["Recently added", records.filter((r) => r.date === new Date().toLocaleDateString()).length, Clock],
          ].map(([label, value, Icon]) => (
            <div key={label} className="rounded-xl bg-[#F3F7F3] p-4">
              <Icon size={19} className="text-[#36845D]" />
              <p className="mt-3 text-xs text-gray-400">{label}</p>
              <p className="mt-1 text-xl font-bold text-[#174C3A]">{value}</p>
            </div>
          ))}
        </div>
      </div>

      <Panel title="Your Documents" subtitle="Files selected in this browser session">
        {filtered.length === 0 ? (
          <EmptyState icon={FileText} title="No medical records found" description="Use Add Record to select a document from your device." />
        ) : (
          <div className="space-y-3">
            {filtered.map((record) => (
              <div key={record.id} className="flex flex-col justify-between gap-3 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3EC] text-[#36845D]">
                    <FileText size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold">{record.name}</p>
                    <p className="mt-1 text-[10px] text-gray-400">{record.category} · {record.size} · {record.date}</p>
                  </div>
                </div>
                <button onClick={() => removeRecord(record.id)}
                  className="flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-red-500 hover:bg-red-50">
                  <Trash2 size={15} /> Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </Panel>

      <div className="rounded-xl bg-amber-50 p-4 text-xs leading-6 text-amber-800">
        <strong>Important:</strong> This frontend demonstration saves document details only, not the actual file contents. Selected files are not uploaded or securely stored. Do not use this demo to store sensitive real medical documents.
      </div>
    </MotherLayout>
  );
}

/* 5. MOTHER PROFILE AND SETTINGS */

export function MotherProfile() {
  const initialName = localStorage.getItem("motherName") || "Sarah";
  const initialEmail = localStorage.getItem("motherEmail") || "";

  const [form, setForm] = useState(readData("motherProfile", {
    name: initialName,
    email: initialEmail,
    phone: "",
    birthDate: "",
    address: "",
    emergencyContact: "",
    emergencyPhone: "",
  }));

  const [notifications, setNotifications] = useState(readData("motherPreferences", {
    appointments: true,
    reminders: true,
    updates: false,
  }));

  const [passwordForm, setPasswordForm] = useState({
    current: "", next: "", confirm: ""
  });

  const [profilePicture, setProfilePicture] = useState(
    readData("motherProfilePicture", "")
  );

  const update = (field, value) => setForm((old) => ({ ...old, [field]: value }));

  const saveProfile = (e) => {
    e.preventDefault();
    saveData("motherProfile", form);
    localStorage.setItem("motherName", form.name);
    localStorage.setItem("motherEmail", form.email);
    addNotification({
      title: "Profile updated",
      message: "Your personal profile information was saved.",
      link: "/mother/profile",
      type: "profile",
    });
    toast.success("Profile updated locally.");
  };

  const changeProfilePicture = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Please choose an image smaller than 2 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const image = String(reader.result || "");
      setProfilePicture(image);
      saveData("motherProfilePicture", image);
      addNotification({
        title: "Profile picture updated",
        message: "Your profile picture was changed.",
        link: "/mother/profile",
        type: "profile",
      });
      toast.success("Profile picture updated.");
    };
    reader.readAsDataURL(file);
  };

  const removeProfilePicture = () => {
    setProfilePicture("");
    localStorage.removeItem("motherProfilePicture");
    toast.success("Profile picture removed.");
  };

  const togglePreference = (field) => {
    const next = { ...notifications, [field]: !notifications[field] };
    setNotifications(next);
    saveData("motherPreferences", next);
    toast.success("Preference updated.");
  };

  const updatePassword = (e) => {
    e.preventDefault();

    const account = readData("motherAccount", null);
    if (!account) {
      toast.error("No local account is available to update.");
      return;
    }

    if (passwordForm.current !== account.password) {
      toast.error("Current password is incorrect.");
      return;
    }

    if (passwordForm.next.length < 8) {
      toast.error("New password must be at least 8 characters.");
      return;
    }

    if (passwordForm.next !== passwordForm.confirm) {
      toast.error("Passwords do not match.");
      return;
    }

    saveData("motherAccount", { ...account, password: passwordForm.next });
    addNotification({
      title: "Password updated",
      message: "Your local demo account password was changed.",
      link: "/mother/profile",
      type: "security",
    });
    toast.success("Password updated for this demo account.");
    setPasswordForm({ current: "", next: "", confirm: "" });
  };

  return (
    <MotherLayout title="Profile & Settings" subtitle="Manage your personal information and preferences">
      <PageHeading
        eyebrow="Your account"
        title="Profile & Settings"
        description="Manage your profile information and application preferences."
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_1.5fr]">
        <div className="space-y-6">
          <Panel title="Profile Overview">
            <div className="flex flex-col items-center py-4 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#DDECE2] text-3xl font-bold text-[#174C3A]">
                {profilePicture ? (
                  <img src={profilePicture} alt={`${form.name} profile`} className="h-full w-full rounded-full object-cover" />
                ) : (
                  form.name.charAt(0).toUpperCase()
                )}
              </div>
              <div className="mt-4 flex gap-2">
                <label className="cursor-pointer rounded-lg border border-[#174C3A] px-3 py-2 text-xs font-bold text-[#174C3A]">
                  Upload Photo
                  <input type="file" accept="image/*" className="hidden" onChange={changeProfilePicture} />
                </label>
                {profilePicture && (
                  <button type="button" onClick={removeProfilePicture}
                    className="rounded-lg px-3 py-2 text-xs font-bold text-red-500 hover:bg-red-50">
                    Remove
                  </button>
                )}
              </div>
              <h3 className="mt-4 text-lg font-bold">{form.name}</h3>
              <p className="mt-1 text-xs text-gray-400">Mother Account</p>
              <span className="mt-3 rounded-full bg-[#EAF3EC] px-3 py-1.5 text-[10px] font-bold text-[#36845D]">
                Local Demo Account
              </span>
            </div>
            <div className="space-y-3 border-t border-gray-100 pt-5 text-xs text-gray-500">
              <p className="flex items-center gap-2"><Mail size={15} /> {form.email || "No email provided"}</p>
              <p className="flex items-center gap-2"><Phone size={15} /> {form.phone || "No phone provided"}</p>
            </div>
          </Panel>

          <Panel title="Account Preferences" subtitle="Control your application notifications">
            {[
              ["appointments", "Appointment notifications", "Updates about appointment requests"],
              ["reminders", "Pregnancy reminders", "Personal reminder preferences"],
              ["updates", "Platform updates", "General application announcements"],
            ].map(([key, label, description]) => (
              <div key={key} className="flex items-center justify-between gap-3 border-b border-gray-100 py-4 last:border-0">
                <div>
                  <p className="text-sm font-semibold">{label}</p>
                  <p className="mt-1 text-[10px] text-gray-400">{description}</p>
                </div>
                <button onClick={() => togglePreference(key)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${notifications[key] ? "bg-[#36845D]" : "bg-gray-300"}`}>
                  <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${notifications[key] ? "left-6" : "left-1"}`} />
                </button>
              </div>
            ))}
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Personal Information" subtitle="Update the information displayed on your account">
            <form onSubmit={saveProfile} className="grid gap-4 sm:grid-cols-2">
              {[
                ["name", "Full name", "text"],
                ["email", "Email address", "email"],
                ["phone", "Phone number", "tel"],
                ["birthDate", "Date of birth", "date"],
              ].map(([key, label, type]) => (
                <label key={key} className="text-xs font-semibold text-gray-600">
                  {label}
                  <input type={type} value={form[key]}
                    onChange={(e) => update(key, e.target.value)}
                    required={key === "name" || key === "email"}
                    className="mt-2 w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#174C3A]" />
                </label>
              ))}
              <label className="text-xs font-semibold text-gray-600 sm:col-span-2">
                Address
                <textarea rows={2} value={form.address}
                  onChange={(e) => update("address", e.target.value)}
                  className="mt-2 w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#174C3A]" />
              </label>
              <label className="text-xs font-semibold text-gray-600">
                Emergency contact name
                <input value={form.emergencyContact}
                  onChange={(e) => update("emergencyContact", e.target.value)}
                  className="mt-2 w-full rounded-xl border border-gray-200 p-3 text-sm outline-none" />
              </label>
              <label className="text-xs font-semibold text-gray-600">
                Emergency contact number
                <input type="tel" value={form.emergencyPhone}
                  onChange={(e) => update("emergencyPhone", e.target.value)}
                  className="mt-2 w-full rounded-xl border border-gray-200 p-3 text-sm outline-none" />
              </label>
              <div className="sm:col-span-2">
                <button className="flex items-center gap-2 rounded-xl bg-[#174C3A] px-6 py-3 text-sm font-bold text-white hover:bg-[#103B2D]">
                  <Save size={17} /> Save Changes
                </button>
              </div>
            </form>
          </Panel>

          <Panel title="Change Password" subtitle="Update the password stored for this local demo account">
            <form onSubmit={updatePassword} className="space-y-4">
              {[
                ["current", "Current password"],
                ["next", "New password"],
                ["confirm", "Confirm new password"],
              ].map(([key, label]) => (
                <label key={key} className="block text-xs font-semibold text-gray-600">
                  {label}
                  <input type="password" value={passwordForm[key]}
                    onChange={(e) => setPasswordForm((old) => ({ ...old, [key]: e.target.value }))}
                    required className="mt-2 w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#174C3A]" />
                </label>
              ))}
              <button className="rounded-xl border border-[#174C3A] px-5 py-3 text-xs font-bold text-[#174C3A] hover:bg-[#F1F6F2]">
                Update Password
              </button>
            </form>
          </Panel>
        </div>
      </div>

      <div className="rounded-xl bg-[#F0F5EF] p-4 text-xs leading-6 text-gray-600">
        <strong className="text-[#174C3A]">Privacy notice:</strong> This frontend demonstration stores profile details, preferences and demo account information in browser localStorage. It is not a secure clinical record system.
      </div>
    </MotherLayout>
  );
}

export function MotherSettings() {
  const [preferences, setPreferences] = useState(readData("motherPreferences", {
    appointments: true,
    reminders: true,
    updates: false,
  }));

  const [privacy, setPrivacy] = useState(readData("motherPrivacySettings", {
    shareProgress: false,
    compactDashboard: false,
  }));

  const updatePreference = (key) => {
    const next = { ...preferences, [key]: !preferences[key] };
    setPreferences(next);
    saveData("motherPreferences", next);
    toast.success("Notification preference saved.");
  };

  const updatePrivacy = (key) => {
    const next = { ...privacy, [key]: !privacy[key] };
    setPrivacy(next);
    saveData("motherPrivacySettings", next);
    toast.success("Setting saved.");
  };

  const clearPersonalData = () => {
    [
      "motherProfile",
      "motherProfilePicture",
      "motherPreferences",
      "motherPrivacySettings",
      "pregnancyDetails",
      "pregnancyJournal",
      "motherAppointments",
      "connectedDoctors",
      "motherRecords",
    ].forEach((key) => localStorage.removeItem(key));
    setPreferences({ appointments: true, reminders: true, updates: false });
    setPrivacy({ shareProgress: false, compactDashboard: false });
    toast.success("Personal demo data cleared.");
  };

  return (
    <MotherLayout title="Settings" subtitle="Control notifications, privacy and demo data">
      <PageHeading
        eyebrow="Application preferences"
        title="Settings"
        description="Manage your notification choices and clear personal data stored in this browser."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Notifications" subtitle="Choose what you want to be notified about">
          {[
            ["appointments", "Appointment updates", "Changes and reminders for your appointments"],
            ["reminders", "Pregnancy reminders", "Personal pregnancy tracking reminders"],
            ["updates", "Platform updates", "General Pregnant Care announcements"],
          ].map(([key, label, description]) => (
            <div key={key} className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0">
              <div>
                <p className="text-sm font-semibold">{label}</p>
                <p className="mt-1 text-xs text-gray-400">{description}</p>
              </div>
              <button type="button" aria-label={`Toggle ${label}`} onClick={() => updatePreference(key)}
                className={`relative h-6 w-11 shrink-0 rounded-full ${preferences[key] ? "bg-[#36845D]" : "bg-gray-300"}`}>
                <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${preferences[key] ? "left-6" : "left-1"}`} />
              </button>
            </div>
          ))}
        </Panel>

        <Panel title="Privacy" subtitle="Manage local demo preferences">
          {[
            ["shareProgress", "Share pregnancy progress", "Show pregnancy status in local account views"],
            ["compactDashboard", "Compact dashboard", "Apply a denser dashboard presentation preference"],
          ].map(([key, label, description]) => (
            <div key={key} className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0">
              <div>
                <p className="text-sm font-semibold">{label}</p>
                <p className="mt-1 text-xs text-gray-400">{description}</p>
              </div>
              <button type="button" aria-label={`Toggle ${label}`} onClick={() => updatePrivacy(key)}
                className={`relative h-6 w-11 shrink-0 rounded-full ${privacy[key] ? "bg-[#36845D]" : "bg-gray-300"}`}>
                <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${privacy[key] ? "left-6" : "left-1"}`} />
              </button>
            </div>
          ))}
        </Panel>
      </div>

      <Panel title="Local Demo Data" subtitle="Clear private application data stored in this browser">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="max-w-xl text-xs leading-5 text-gray-500">
            This removes your profile, picture, tracker details, appointments, doctor connections, preferences and record metadata.
            Account login and display name will remain active until you log out.
          </p>
          <button type="button" onClick={clearPersonalData}
            className="shrink-0 rounded-xl border border-red-200 px-5 py-3 text-xs font-bold text-red-600 hover:bg-red-50">
            Clear Personal Data
          </button>
        </div>
      </Panel>
    </MotherLayout>
  );
}