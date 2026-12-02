
import { Link } from "react-router-dom";
import {
  Users,
  CalendarDays,
  ClipboardCheck,
  Clock,
  ArrowUpRight,
  ArrowRight,
  Plus,
  Bell,
  CheckCircle2,
} from "lucide-react";
import { useDoctor } from "../../../contexts/DoctorContext";

export default function DoctorDashboard() {
  const { doctor, patients, appointments, requests } = useDoctor();

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const todayDate = new Date().toLocaleDateString("en-CA");
  const dashboardStats = [
    { title: "Connected Patients", value: String(patients.length), description: "Patients linked to your account", icon: Users, color: "bg-blue-50 text-blue-600" },
    { title: "Today's Appointments", value: String(appointments.filter((item) => item.date === todayDate).length), description: "Appointments scheduled today", icon: CalendarDays, color: "bg-emerald-50 text-emerald-600" },
    { title: "Completed Visits", value: String(appointments.filter((item) => item.status === "completed").length), description: "Completed consultations", icon: ClipboardCheck, color: "bg-purple-50 text-purple-600" },
    { title: "Pending Requests", value: String(requests.filter((item) => item.status === "pending").length), description: "Requests awaiting your response", icon: Clock, color: "bg-amber-50 text-amber-600" },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-emerald-600">
            {today}
          </p>

          <h1 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
            Welcome, Dr. {doctor?.fullName?.split(" ")[0] || "Doctor"}
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Here's an overview of your professional workspace.
          </p>
        </div>

        <Link
          to="/doctor/appointments"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          <Plus size={18} />
          Manage Appointments
        </Link>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-slate-800">
            Overview
          </h2>
          <span className="text-xs text-slate-400">
            Demo statistics
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {dashboardStats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className={`rounded-xl p-3 ${item.color}`}>
                    <Icon size={22} />
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-slate-300"
                  />
                </div>

                <p className="mt-5 text-2xl font-bold text-slate-800">
                  {item.value}
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {item.title}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main dashboard sections */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Appointments */}
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-slate-800">
                Upcoming Appointments
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Your upcoming consultation schedule
              </p>
            </div>

            <Link
              to="/doctor/appointments"
              className="flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
            >
              View All
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="flex min-h-64 flex-col items-center justify-center py-10 text-center">
            <div className="rounded-full bg-emerald-50 p-5 text-emerald-600">
              <CalendarDays size={32} />
            </div>

            <h3 className="mt-4 font-semibold text-slate-700">
              No appointments yet
            </h3>

            <p className="mt-2 max-w-xs text-sm leading-6 text-slate-400">
              Your upcoming appointments will appear here when
              patients book consultations with you.
            </p>

            <Link
              to="/doctor/appointments"
              className="mt-5 text-sm font-semibold text-emerald-600 hover:underline"
            >
              Open appointment manager
            </Link>
          </div>
        </div>

        {/* Notifications */}
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-800">
                Notifications
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Recent updates
              </p>
            </div>

            <Bell size={20} className="text-emerald-600" />
          </div>

          <div className="flex min-h-64 flex-col items-center justify-center py-10 text-center">
            <div className="rounded-full bg-slate-50 p-4 text-slate-400">
              <Bell size={27} />
            </div>

            <h3 className="mt-4 font-semibold text-slate-700">
              You're all caught up
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              New notifications will appear here.
            </p>
          </div>
        </div>
      </section>

      {/* Quick actions */}
      <section>
        <h2 className="mb-4 font-semibold text-slate-800">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            to="/doctor/patients"
            className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:border-emerald-200 hover:shadow-md"
          >
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Users size={23} />
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-slate-800">
                View Patients
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Manage connected patients
              </p>
            </div>

            <ArrowRight
              size={18}
              className="text-slate-300 transition group-hover:text-emerald-600"
            />
          </Link>

          <Link
            to="/doctor/appointments"
            className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:border-emerald-200 hover:shadow-md"
          >
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <CalendarDays size={23} />
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-slate-800">
                Appointments
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                View appointment schedule
              </p>
            </div>

            <ArrowRight
              size={18}
              className="text-slate-300 transition group-hover:text-emerald-600"
            />
          </Link>

          <Link
            to="/doctor/records"
            className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:border-emerald-200 hover:shadow-md"
          >
            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <ClipboardCheck size={23} />
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-slate-800">
                Medical Records
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Access authorised records
              </p>
            </div>

            <ArrowRight
              size={18}
              className="text-slate-300 transition group-hover:text-emerald-600"
            />
          </Link>
        </div>
      </section>

      {/* Account information */}
      <section className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
        <div className="flex items-start gap-3">
          <CheckCircle2
            size={22}
            className="mt-0.5 shrink-0 text-emerald-600"
          />

          <div>
            <h3 className="font-semibold text-emerald-900">
              Professional Account
            </h3>
            <p className="mt-1 text-sm leading-6 text-emerald-800">
              You are viewing the Doctor Portal demonstration.
              Dashboard figures and appointment information will be
              connected to the application data as those features are built.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
