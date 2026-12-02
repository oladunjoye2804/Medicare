
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  Search,
  Eye,
  CheckCircle,
  XCircle,
  CalendarClock,
} from "lucide-react";
import toast from "react-hot-toast";
import { useDoctor } from "../../../contexts/DoctorContext";

const statusStyles = {
  pending: "bg-amber-50 text-amber-700",
  confirmed: "bg-emerald-50 text-emerald-700",
  declined: "bg-red-50 text-red-700",
  completed: "bg-blue-50 text-blue-700",
  cancelled: "bg-slate-100 text-slate-600",
};

function formatDate(date) {
  if (!date) return "Not scheduled";

  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );
}

export default function DoctorAppointments() {
  const {
    appointments = [],
    updateAppointmentStatus,
  } = useDoctor();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredAppointments = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    return appointments
      .filter((appointment) => {
        const matchesSearch =
          (appointment.patientName || "")
            .toLowerCase()
            .includes(searchTerm) ||
          (appointment.id || "")
            .toLowerCase()
            .includes(searchTerm) ||
          (appointment.patientId || "")
            .toLowerCase()
            .includes(searchTerm);

        const matchesFilter =
          filter === "all" || appointment.status === filter;

        return matchesSearch && matchesFilter;
      })
      .sort((a, b) =>
        `${a.date} ${a.time}`.localeCompare(
          `${b.date} ${b.time}`
        )
      );
  }, [appointments, search, filter]);

  const pending = appointments.filter(
    (item) => item.status === "pending"
  ).length;

  const confirmed = appointments.filter(
    (item) => item.status === "confirmed"
  ).length;

  const completed = appointments.filter(
    (item) => item.status === "completed"
  ).length;

  const handleStatus = (id, status) => {
    const result = updateAppointmentStatus(id, status);

    if (result.success) {
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="space-y-7">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Appointments
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          View and manage your patient appointments.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total Appointments</p>
            <CalendarDays className="text-emerald-600" size={22} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-slate-800">
            {appointments.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Pending</p>
          <h2 className="mt-3 text-3xl font-bold text-amber-600">
            {pending}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Confirmed</p>
          <h2 className="mt-3 text-3xl font-bold text-emerald-600">
            {confirmed}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Completed</p>
          <h2 className="mt-3 text-3xl font-bold text-blue-600">
            {completed}
          </h2>
        </div>
      </div>

      {/* Search and filter */}
      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search patient or appointment ID..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-emerald-500"
            />
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
          >
            <option value="all">All appointments</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="declined">Declined</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* Appointment list */}
        <div className="space-y-4">
          {filteredAppointments.map((appointment) => (
            <div
              key={appointment.id}
              className="rounded-xl border border-slate-100 p-4 transition hover:border-emerald-100 hover:bg-slate-50/50"
            >
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <CalendarDays size={21} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-800">
                      {appointment.patientName}
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                      {appointment.id} · {appointment.patientId}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-500">
                      <span className="flex items-center gap-1">
                        <CalendarDays size={14} />
                        {formatDate(appointment.date)}
                      </span>

                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {appointment.time}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-slate-500">
                      {appointment.type} · {appointment.mode}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                      statusStyles[appointment.status] ||
                      "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {appointment.status}
                  </span>

                  {appointment.status === "pending" && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          handleStatus(appointment.id, "confirmed")
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                      >
                        <CheckCircle size={14} />
                        Accept
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleStatus(appointment.id, "declined")
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-100"
                      >
                        <XCircle size={14} />
                        Decline
                      </button>
                    </>
                  )}

                  <Link
                    to={`/doctor/appointments/${appointment.id}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    <Eye size={14} />
                    View
                  </Link>

                  {appointment.status === "confirmed" && (
                    <Link
                      to={`/doctor/appointments/${appointment.id}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                    >
                      <CalendarClock size={14} />
                      Reschedule
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredAppointments.length === 0 && (
          <div className="py-12 text-center">
            <CalendarDays
              size={36}
              className="mx-auto text-slate-300"
            />
            <h3 className="mt-3 font-semibold text-slate-700">
              No appointments found
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Try changing your search or filter.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
