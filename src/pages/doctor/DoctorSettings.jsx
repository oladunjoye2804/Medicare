import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Lock, LogOut, Save } from "lucide-react";
import toast from "react-hot-toast";
import { useDoctor } from "../../contexts/DoctorContext";

export default function DoctorSettings() {
  const navigate = useNavigate();
  const { doctor, logout, resetPassword } = useDoctor();
  const [password, setPassword] = useState({ current: "", next: "", confirm: "" });
  const [preferences, setPreferences] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("doctorPreferences") || '{"requests":true,"appointments":true,"verification":true}');
    } catch {
      return { requests: true, appointments: true, verification: true };
    }
  });

  const togglePreference = (key) => {
    const next = { ...preferences, [key]: !preferences[key] };
    setPreferences(next);
    localStorage.setItem("doctorPreferences", JSON.stringify(next));
    toast.success("Notification preference saved.");
  };

  const changePassword = (event) => {
    event.preventDefault();
    if (!doctor) return;
    if (password.next.length < 8) {
      toast.error("New password must be at least 8 characters.");
      return;
    }
    if (password.next !== password.confirm) {
      toast.error("Passwords do not match.");
      return;
    }
    const result = resetPassword(doctor.email, password.next);
    if (!result.success) toast.error(result.message);
    else {
      toast.success(result.message);
      setPassword({ current: "", next: "", confirm: "" });
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/doctor/login");
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-emerald-600">Account preferences</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">Doctor Settings</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600"><Bell size={20} /></div>
            <div><h2 className="font-semibold text-slate-800">Notification Preferences</h2><p className="text-xs text-slate-400">Choose which updates you receive</p></div>
          </div>
          {[
            ["requests", "Patient requests", "New patient connection requests"],
            ["appointments", "Appointments", "Appointment confirmations and changes"],
            ["verification", "Verification", "Verification decisions and account updates"],
          ].map(([key, label, description]) => (
            <div key={key} className="flex items-center justify-between gap-4 border-t border-slate-100 py-4">
              <div><p className="text-sm font-semibold text-slate-700">{label}</p><p className="mt-1 text-xs text-slate-400">{description}</p></div>
              <button type="button" onClick={() => togglePreference(key)} className={`relative h-6 w-11 rounded-full ${preferences[key] ? "bg-emerald-600" : "bg-slate-300"}`}>
                <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${preferences[key] ? "left-6" : "left-1"}`} />
              </button>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600"><Lock size={20} /></div>
            <div><h2 className="font-semibold text-slate-800">Change Password</h2><p className="text-xs text-slate-400">Demo account password settings</p></div>
          </div>
          <form onSubmit={changePassword} className="space-y-4">
            {[
              ["current", "Current password"],
              ["next", "New password"],
              ["confirm", "Confirm new password"],
            ].map(([key, label]) => (
              <label key={key} className="block text-sm font-medium text-slate-700">
                {label}
                <input type="password" value={password[key]} onChange={(event) => setPassword((previous) => ({ ...previous, [key]: event.target.value }))} required className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500" />
              </label>
            ))}
            <button className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white"><Save size={16} /> Update Password</button>
          </form>
        </section>
      </div>

      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-red-100 bg-red-50 p-5 sm:flex-row sm:items-center">
        <div><h2 className="font-semibold text-red-800">Sign out</h2><p className="mt-1 text-sm text-red-600">End this doctor demo session.</p></div>
        <button type="button" onClick={handleLogout} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-red-600 shadow-sm"><LogOut size={17} /> Sign Out</button>
      </section>
    </div>
  );
}
