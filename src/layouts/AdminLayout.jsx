import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  ShieldCheck, LayoutDashboard, Stethoscope, Users, CalendarDays,
  UserPlus, Bell, Settings, LogOut, Menu, X
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../contexts/AuthContext";
import { signOutAccount } from "../services/firebaseAuth";

const items = [
  { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Doctors", path: "/admin/doctors", icon: Stethoscope },
  { label: "Mothers", path: "/admin/mothers", icon: Users },
  { label: "Appointments", path: "/admin/appointments", icon: CalendarDays },
  { label: "Patient Requests", path: "/admin/requests", icon: UserPlus },
  { label: "Notifications", path: "/admin/notifications", icon: Bell },
  { label: "Settings", path: "/admin/settings", icon: Settings },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const name = user?.displayName || user?.email || "Administrator";

  const logout = async () => {
    try {
    await signOutAccount();
    toast.success("Admin logged out.");
    navigate("/admin/login");
    } catch (error) {
    toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {open && <button aria-label="Close navigation" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-[#172033] text-white transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <NavLink to="/admin/dashboard" className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-500 p-2"><ShieldCheck size={22} /></div>
            <div><p className="font-bold">Pregnant Care</p><p className="text-[10px] tracking-widest text-slate-400">ADMIN PORTAL</p></div>
          </NavLink>
          <button onClick={() => setOpen(false)} className="lg:hidden"><X size={21} /></button>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.path} to={item.path} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${isActive ? "bg-violet-500 text-white" : "text-slate-300 hover:bg-white/5"}`}>
                <Icon size={19} /> {item.label}
              </NavLink>
            );
          })}
        </nav>
        <button onClick={logout} className="m-4 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-300 hover:bg-red-500/10"><LogOut size={19} /> Sign Out</button>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-100 bg-white px-4 sm:px-8">
          <button onClick={() => setOpen(true)} className="rounded-lg p-2 lg:hidden"><Menu size={22} /></button>
          <div><p className="text-sm font-bold text-slate-800">Administration</p><p className="text-xs text-slate-400">Platform management</p></div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700">{name.charAt(0)}</div>
        </header>
        <main className="mx-auto max-w-7xl p-4 sm:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
