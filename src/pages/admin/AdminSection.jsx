import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users, Stethoscope, CalendarDays, UserPlus, ShieldCheck,
  Search, CheckCircle2, XCircle, Clock3, Eye, X, Bell, Trash2,
  Lock, LogOut
} from "lucide-react";
import toast from "react-hot-toast";
import { useDoctor } from "../../contexts/DoctorContext";
import { useAuth } from "../../contexts/AuthContext";
import {
  getFirebaseErrorMessage,
  sendPasswordReset,
  signOutAccount,
} from "../../services/firebaseAuth";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../../firebase";

const read = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

function Heading({ title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div><p className="text-sm font-medium text-violet-600">Administration</p><h1 className="mt-1 text-2xl font-bold text-slate-800 sm:text-3xl">{title}</h1>{subtitle && <p className="mt-2 text-sm text-slate-500">{subtitle}</p>}</div>
      {action}
    </div>
  );
}

export function AdminDashboard() {
  const { getDoctors, patients, requests, appointments } = useDoctor();
  const mothersAccount = read("motherAccount", null);
  const motherCount = mothersAccount ? 1 + patients.length : patients.length;
  const doctors = getDoctors();
  const stats = [
    ["Registered mothers", motherCount, Users, "bg-blue-50 text-blue-600"],
    ["Registered doctors", doctors.length, Stethoscope, "bg-violet-50 text-violet-600"],
    ["Verified doctors", doctors.filter((d) => d.verificationStatus === "approved").length, ShieldCheck, "bg-emerald-50 text-emerald-600"],
    ["Pending verifications", doctors.filter((d) => d.verificationStatus === "pending").length, Clock3, "bg-amber-50 text-amber-600"],
    ["Total appointments", appointments.length + read("motherAppointments", []).length, CalendarDays, "bg-cyan-50 text-cyan-600"],
    ["Pending requests", requests.filter((r) => r.status === "pending").length, UserPlus, "bg-rose-50 text-rose-600"],
  ];

  return (
    <div className="space-y-6">
      <Heading title="Platform Overview" subtitle="A snapshot of Pregnant Care activity." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map(([label, value, Icon, color]) => (
          <div key={label} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between"><div className={`rounded-xl p-3 ${color}`}><Icon size={21} /></div></div>
            <p className="mt-5 text-3xl font-bold text-slate-800">{value}</p><p className="mt-1 text-sm font-semibold text-slate-600">{label}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-100 bg-white p-6"><h2 className="font-bold text-slate-800">Verification Status</h2><div className="mt-5 space-y-4">{["approved", "pending", "rejected", "not_submitted"].map((status) => { const count = doctors.filter((d) => d.verificationStatus === status).length; return <div key={status}><div className="mb-1 flex justify-between text-xs"><span className="capitalize text-slate-600">{status.replace("_", " ")}</span><span className="font-bold">{count}</span></div><div className="h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-violet-500" style={{ width: `${doctors.length ? (count / doctors.length) * 100 : 0}%` }} /></div></div>; })}</div></section>
        <section className="rounded-2xl border border-slate-100 bg-white p-6"><h2 className="font-bold text-slate-800">Recent Activity</h2><div className="mt-5 space-y-3 text-sm text-slate-500">{requests.slice(0, 4).map((request) => <div key={request.id} className="rounded-xl bg-slate-50 p-3"><p className="font-semibold text-slate-700">{request.patientName}</p><p className="mt-1 text-xs">Connection request · {request.status}</p></div>)}</div></section>
      </div>
    </div>
  );
}

export function AdminDoctors() {
  const { decideDoctorVerification } = useDoctor();
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [reason, setReason] = useState("");
  const [decisionLoading, setDecisionLoading] = useState(false);

  useEffect(() => {
    if (!db) return undefined;
    const doctorQuery = query(
      collection(db, "users"),
      where("role", "==", "doctor")
    );
    return onSnapshot(
      doctorQuery,
      (snapshot) => {
        setDoctors(snapshot.docs.map((doctorDocument) => ({
          ...doctorDocument.data(),
          id: doctorDocument.id,
        })));
      },
      (error) => toast.error(getFirebaseErrorMessage(error))
    );
  }, []);

  const filtered = doctors.filter((doctor) => {
    const matchesSearch = `${doctor.fullName} ${doctor.email} ${doctor.specialty}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (filter === "all" || doctor.verificationStatus === filter);
  });

  const decide = async (id, decision) => {
    if (decisionLoading) return;
    if (decision === "reject" && !reason.trim()) {
      toast.error("Please enter a rejection reason.");
      return;
    }
    setDecisionLoading(true);
    try {
      const result = await decideDoctorVerification(id, decision, reason);
      if (!result.success) {
        toast.error(result.message);
        return;
      }
      toast.success(result.message);
      setSelected(null);
      setReason("");
    } finally {
      setDecisionLoading(false);
    }
  };

  return (
    <div>
      <Heading title="Doctor Management" subtitle="Search, review and verify professional accounts." />
      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1"><Search className="absolute left-3 top-3 text-slate-400" size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search doctors..." className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm" /></div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-xl border border-slate-200 px-4 py-3 text-sm">{["all", "approved", "pending", "rejected", "not_submitted"].map((v) => <option key={v} value={v}>{v.replace("_", " ")}</option>)}</select>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white">
        <table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-400"><tr><th className="px-5 py-4">Doctor</th><th>Specialty</th><th>Status</th><th className="px-5 py-4">Actions</th></tr></thead><tbody className="divide-y divide-slate-100">{filtered.map((doctor) => <tr key={doctor.id}><td className="px-5 py-4"><p className="font-semibold text-slate-800">{doctor.fullName}</p><p className="mt-1 text-xs text-slate-400">{doctor.email}</p></td><td>{doctor.specialty}</td><td><span className={`rounded-full px-3 py-1.5 text-xs font-bold ${doctor.verificationStatus === "approved" ? "bg-emerald-50 text-emerald-700" : doctor.verificationStatus === "pending" ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-600"}`}>{doctor.verificationStatus?.replace("_", " ")}</span></td><td className="px-5 py-4"><button onClick={() => setSelected(doctor)} className="inline-flex items-center gap-2 text-xs font-bold text-violet-600"><Eye size={15} /> View</button></td></tr>)}</tbody></table>
      </div>
      {selected && <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/40 p-4" onClick={() => setSelected(null)}><div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6" onClick={(e) => e.stopPropagation()}><div className="flex justify-between"><h2 className="font-bold text-slate-800">{selected.fullName}</h2><button onClick={() => setSelected(null)}><X size={20} /></button></div><div className="mt-5 space-y-3 text-sm"><p><b>Email:</b> {selected.email}</p><p><b>Specialty:</b> {selected.specialty}</p><p><b>Qualification:</b> {selected.qualification || selected.verificationData?.qualification || "Not provided"}</p><p><b>Clinic:</b> {selected.clinicName || "Not provided"}</p><p><b>Registration:</b> {selected.verificationData?.registrationNumber || "Not submitted"}</p><p><b>Institution:</b> {selected.verificationData?.institution || "Not submitted"}</p>{selected.rejectionReason && <p className="rounded-lg bg-red-50 p-3 text-red-700"><b>Rejection reason:</b> {selected.rejectionReason}</p>}</div>{selected.verificationStatus === "pending" && <div className="mt-6 space-y-3"><textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Required when rejecting" rows={3} className="w-full rounded-xl border border-slate-200 p-3 text-sm" /><div className="flex gap-3"><button onClick={() => decide(selected.id, "approve")} className="flex-1 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white"><CheckCircle2 className="mr-2 inline" size={17} />Approve</button><button onClick={() => decide(selected.id, "reject")} className="flex-1 rounded-xl bg-red-600 py-3 text-sm font-bold text-white"><XCircle className="mr-2 inline" size={17} />Reject</button></div></div>}</div></div>}
    </div>
  );
}

export function AdminMothers() {
  const { patients } = useDoctor();
  const account = read("motherAccount", null);
  const [search, setSearch] = useState("");
  const mothers = [
    ...(account ? [{ id: "MOTHER-DEMO", fullName: account.fullName, email: account.email, phone: account.phone, dateOfBirth: account.dateOfBirth }] : []),
    ...patients.map((p) => ({ id: p.id, fullName: p.fullName, email: p.email, phone: p.phone, dateOfBirth: "Not provided" })),
  ].filter((mother) => `${mother.fullName} ${mother.email}`.toLowerCase().includes(search.toLowerCase()));

  return <div><Heading title="Mother Management" subtitle="View registered mother accounts and basic connection information." /><div className="relative mb-5"><Search className="absolute left-3 top-3 text-slate-400" size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search mothers..." className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm sm:max-w-md" /></div><div className="grid gap-4 md:grid-cols-2">{mothers.map((mother) => <div key={mother.id} className="rounded-2xl border border-slate-100 bg-white p-5"><div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">{mother.fullName?.charAt(0)}</div><h2 className="mt-4 font-bold text-slate-800">{mother.fullName}</h2><p className="mt-1 text-sm text-slate-500">{mother.email}</p><p className="mt-3 text-xs text-slate-400">Phone: {mother.phone || "Not provided"}</p></div>)}</div></div>;
}

export function AdminAppointments() {
  const { appointments } = useDoctor();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [date, setDate] = useState("");
  const motherAppointments = read("motherAppointments", []);
  const all = [
    ...appointments,
    ...motherAppointments.map((a) => ({ id: `MOTHER-${a.id}`, patientName: read("motherName", "Mother"), doctorName: a.doctor, date: a.date, time: a.time, type: a.type, status: String(a.status).toLowerCase(), mode: "Demo request", notes: a.notes })),
  ];
  const filtered = all.filter((a) => `${a.patientName} ${a.doctorName || ""} ${a.type}`.toLowerCase().includes(search.toLowerCase()) && (status === "all" || a.status === status) && (!date || a.date === date));
  return <div><Heading title="Appointment Management" subtitle="View and filter appointment records." /><div className="mb-5 flex flex-col gap-3 sm:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-3 text-slate-400" size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm" /></div><input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-3 text-sm" /><select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-3 text-sm">{["all", "pending", "confirmed", "cancelled", "declined", "completed"].map((v) => <option key={v} value={v}>{v}</option>)}</select></div><div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-400"><tr><th className="px-5 py-4">Patient</th><th>Date & Time</th><th>Type</th><th>Status</th></tr></thead><tbody className="divide-y divide-slate-100">{filtered.map((a) => <tr key={a.id}><td className="px-5 py-4 font-semibold">{a.patientName}</td><td>{a.date} · {a.time}</td><td>{a.type}</td><td className="capitalize">{a.status}</td></tr>)}</tbody></table></div></div>;
}

export function AdminRequests() {
  const { requests } = useDoctor();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const filtered = requests.filter((r) => `${r.patientName} ${r.patientEmail}`.toLowerCase().includes(search.toLowerCase()) && (status === "all" || r.status === status));
  return <div><Heading title="Patient Requests" subtitle="Review mother-to-doctor connection requests." /><div className="mb-5 flex gap-3"><div className="relative flex-1"><Search className="absolute left-3 top-3 text-slate-400" size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search requests..." className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm" /></div><select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl border border-slate-200 px-3 text-sm"><option value="all">All</option><option value="pending">Pending</option><option value="accepted">Accepted</option><option value="declined">Declined</option></select></div><div className="grid gap-4 md:grid-cols-2">{filtered.map((request) => <div key={request.id} className="rounded-2xl border border-slate-100 bg-white p-5"><p className="font-bold text-slate-800">{request.patientName}</p><p className="mt-1 text-sm text-slate-500">{request.patientEmail}</p><p className="mt-3 text-xs text-slate-400">{request.message}</p><span className="mt-4 inline-block rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold capitalize">{request.status}</span></div>)}</div></div>;
}

export function AdminNotifications() {
  const [notifications, setNotifications] = useState(() => read("adminNotifications", [
    { id: "A1", title: "Admin portal ready", message: "Platform administration tools are available.", date: new Date().toISOString(), read: false },
  ]));
  const save = (next) => { setNotifications(next); localStorage.setItem("adminNotifications", JSON.stringify(next)); };
  return <div><Heading title="Notifications" subtitle="Important platform activities." action={<button onClick={() => save(notifications.map((n) => ({ ...n, read: true })))} className="rounded-xl border border-violet-200 px-4 py-3 text-sm font-bold text-violet-700">Mark all read</button>} /><div className="rounded-2xl border border-slate-100 bg-white p-5">{notifications.map((item) => <div key={item.id} className={`flex items-center justify-between border-b border-slate-100 py-4 last:border-0 ${item.read ? "" : "rounded-xl bg-violet-50 px-3"}`}><div><div className="flex items-center gap-2"><Bell size={15} className="text-violet-500" /><p className="font-semibold text-slate-800">{item.title}</p></div><p className="mt-1 text-sm text-slate-500">{item.message}</p></div><button onClick={() => save(notifications.filter((n) => n.id !== item.id))} className="p-2 text-red-500"><Trash2 size={16} /></button></div>)}</div></div>;
}

export function AdminSettings() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const changePassword = async (event) => {
    event.preventDefault();
    if (!user?.email) return;
    setLoading(true);
    try {
      await sendPasswordReset(user.email);
      toast.success("Password reset instructions have been sent to your email.");
    } catch (error) {
      toast.error(getFirebaseErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };
  const logout = async () => {
    try {
      await signOutAccount();
      toast.success("Logged out successfully.");
      navigate("/admin/login");
    } catch (error) {
      toast.error(getFirebaseErrorMessage(error));
    }
  };
  return (
    <div>
      <Heading title="Admin Settings" subtitle="Manage your Firebase administrator account." />
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-100 bg-white p-6">
          <h2 className="font-bold text-slate-800">Admin Profile</h2>
          <p className="mt-4 text-sm text-slate-600">Signed in as {user?.displayName || user?.email}</p>
        </section>
        <section className="rounded-2xl border border-slate-100 bg-white p-6">
          <h2 className="font-bold text-slate-800">Change Password</h2>
          <p className="mt-2 text-sm text-slate-500">Firebase can email a secure reset link to your administrator address.</p>
          <form onSubmit={changePassword} className="mt-5">
            <button disabled={loading} className="inline-flex items-center gap-2 rounded-xl border border-violet-300 px-5 py-3 text-sm font-bold text-violet-700 disabled:opacity-60">
              <Lock size={16} /> {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        </section>
      </div>
      <button onClick={logout} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-50 px-5 py-3 text-sm font-bold text-red-600">
        <LogOut size={17} /> Sign Out
      </button>
    </div>
  );
}
