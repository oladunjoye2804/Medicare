
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  HeartPulse,
  LayoutDashboard,
  Users,
  CalendarDays,
  FileText,
  UserPlus,
  LogOut,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  Bell,
  Settings,
} from "lucide-react";
import { useDoctor } from "../contexts/DoctorContext";
import toast from "react-hot-toast";

const navigation = [
  {
    title: "MAIN MENU",
    items: [
      {
        label: "Dashboard",
        path: "/doctor/dashboard",
        icon: LayoutDashboard,
      },
      {
        label: "My Patients",
        path: "/doctor/patients",
        icon: Users,
      },
      {
        label: "Appointments",
        path: "/doctor/appointments",
        icon: CalendarDays,
      },
      {
        label: "Patient Requests",
        path: "/doctor/patient-requests",
        icon: UserPlus,
      },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      {
        label: "Medical Records",
        path: "/doctor/records",
        icon: FileText,
      },
      {
        label: "Notifications",
        path: "/doctor/notifications",
        icon: Bell,
      },
      {
        label: "Profile",
        path: "/doctor/profile",
        icon: ShieldCheck,
      },
      {
        label: "Settings",
        path: "/doctor/settings",
        icon: Settings,
      },
    ],
  },
];

export default function DoctorLayout() {
  const { doctor, logout, notifications } = useDoctor();
  const unreadCount = notifications.filter((item) => !item.isRead).length;
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      toast.error(error.message);
      return;
    }
    navigate("/doctor/login");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-100 bg-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <NavLink to="/doctor/dashboard" className="flex items-center gap-2">
            <div className="rounded-xl bg-emerald-600 p-2 text-white">
              <HeartPulse size={23} />
            </div>
            <span className="text-xl font-bold text-slate-800">
              Pregnant<span className="text-emerald-600">Care</span>
            </span>
          </NavLink>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="text-slate-500 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        <div className="border-b border-slate-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
              {doctor?.fullName?.charAt(0)?.toUpperCase() || "D"}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800">
                {doctor?.fullName || "Doctor"}
              </p>
              <p className="truncate text-xs text-slate-500">
                {doctor?.specialty || "Medical Professional"}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
            <ShieldCheck size={15} />
            Verified Professional
          </div>
        </div>

        <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
          {navigation.map((group) => (
            <div key={group.title}>
              <p className="mb-3 px-3 text-[10px] font-bold tracking-widest text-slate-400">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end
                      onClick={() => setSidebarOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                          isActive
                            ? "bg-emerald-50 text-emerald-700"
                            : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                        }`
                      }
                    >
                      <Icon size={19} />
                      {item.label}
                      {item.label === "Notifications" && unreadCount > 0 && (
                        <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1 text-[10px] font-bold text-white">
                          {unreadCount}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-slate-100 p-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-500 transition hover:bg-red-50"
          >
            <LogOut size={19} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="min-h-screen lg:pl-72">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-100 bg-white/95 px-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={23} />
            </button>

            <div>
              <p className="text-sm font-semibold text-slate-800">
                Doctor Portal
              </p>
              <p className="hidden text-xs text-slate-400 sm:block">
                Manage your professional workspace
              </p>
            </div>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 rounded-xl px-2 py-2 hover:bg-slate-50"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-700">
                {doctor?.fullName?.charAt(0)?.toUpperCase() || "D"}
              </div>

              <span className="hidden max-w-32 truncate text-sm font-medium text-slate-700 sm:block">
                {doctor?.fullName || "Doctor"}
              </span>

              <ChevronDown size={16} className="text-slate-400" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-100 bg-white p-2 shadow-lg">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-500 hover:bg-red-50"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </header>

        <main className="mx-auto max-w-7xl p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
