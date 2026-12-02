import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import AuthLayout from "../../layouts/AuthLayout";
import {
  getFirebaseErrorMessage,
  signInAsAdmin,
} from "../../services/firebaseAuth";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await signInAsAdmin(form.email, form.password);
      toast.success("Welcome, Admin.");
      navigate("/admin/dashboard");
    } catch (error) {
      toast.error(getFirebaseErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Admin Login" subtitle="Access the Pregnant Care administration portal.">
      <div className="mb-5 rounded-xl border border-violet-100 bg-violet-50 p-4 text-xs text-slate-600">
        <div className="mb-2 flex items-center gap-2 font-bold text-violet-700"><ShieldCheck size={17} /> Protected administrator access</div>
        An administrator account must be provisioned with the Firebase Admin SDK.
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
