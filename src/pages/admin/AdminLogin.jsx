import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import AuthLayout from "../../layouts/AuthLayout";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (form.email.trim().toLowerCase() === "admin@pregnantcare.com" && form.password === "Admin123") {
        localStorage.setItem("adminSession", "active");
        localStorage.setItem("adminName", "Platform Admin");
        localStorage.setItem("adminEmail", form.email.trim().toLowerCase());
        toast.success("Welcome, Admin.");
        navigate("/admin/dashboard");
      } else {
        toast.error("Invalid admin credentials.");
      }
      setLoading(false);
    }, 500);
  };

  return (
    <AuthLayout title="Admin Login" subtitle="Access the Pregnant Care administration portal.">
      <div className="mb-5 rounded-xl border border-violet-100 bg-violet-50 p-4 text-xs text-slate-600">
        <div className="mb-2 flex items-center gap-2 font-bold text-violet-700"><ShieldCheck size={17} /> Demo administrator</div>
        admin@pregnantcare.com · Admin123
      </div>
      <form onSubmit={submit} className="space-y-5">
        <label className="block text-sm font-semibold text-slate-700">Email address
          <div className="relative mt-2"><Mail className="absolute left-3 top-3.5 text-slate-400" size={18} /><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="w-full rounded-xl border border-slate-200 px-4 py-3 pl-11" /></div>
        </label>
        <label className="block text-sm font-semibold text-slate-700">Password
          <div className="relative mt-2"><Lock className="absolute left-3 top-3.5 text-slate-400" size={18} /><input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required className="w-full rounded-xl border border-slate-200 px-4 py-3 pl-11" /></div>
        </label>
        <button disabled={loading} className="w-full rounded-xl bg-violet-600 py-3.5 font-bold text-white hover:bg-violet-700 disabled:opacity-60">{loading ? "Signing in..." : "Sign in"}</button>
      </form>
    </AuthLayout>
  );
}
