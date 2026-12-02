
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  User,
  MapPin,
  Video,
  CheckCircle,
  XCircle,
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
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );
}

export default function AppointmentDetails() {
  const { id } = useParams();

  const {
    appointments,
    getPatientById,
    updateAppointmentStatus,
    rescheduleAppointment,
  } = useDoctor();

  const appointment = appointments.find(
    (item) => item.id === id
  );

  const patient = appointment
    ? getPatientById(appointment.patientId)
    : null;

  const [date, setDate] = useState(appointment?.date || "");
  const [time, setTime] = useState(appointment?.time || "");
  const [showReschedule, setShowReschedule] = useState(false);

  if (!appointment) {
    return (
      <div className="rounded-2xl border border-slate-100 bg-white p-10 text-center">
        <CalendarDays
          size={40}
          className="mx-auto text-slate-300"
        />
        <h2 className="mt-4 text-xl font-bold text-slate-800">
          Appointment not found
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          This appointment may have been removed or does not exist.
        </p>
        <Link
          to="/doctor/appointments"
          className="mt-5 inline-flex rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Back to Appointments
        </Link>
      </div>
    );
  }

  const handleStatus = (status) => {
    const result = updateAppointmentStatus(appointment.id, status);

    if (result.success) {
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  };

  const handleReschedule = (event) => {
    event.preventDefault();

    const result = rescheduleAppointment(
      appointment.id,
      date,
      time
    );

    if (result.success) {
      toast.success(result.message);
      setShowReschedule(false);
    } else {
      toast.error(result.message);
    }
  };

  const canReschedule = ![
    "declined",
    "cancelled",
    "completed",
  ].includes(appointment.status);

  return (
    <div className="space-y-7">
      {/* Heading */}
      <div>
        <Link
          to="/doctor/appointments"
          className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-emerald-600"
        >
          <ArrowLeft size={17} />
          Back to Appointments
        </Link>

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Appointment Details
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Appointment ID: {appointment.id}
            </p>
          </div>

          <span
            className={`w-fit rounded-full px-4 py-2 text-xs font-semibold capitalize ${
              statusStyles[appointment.status] ||
              "bg-slate-100 text-slate-600"
            }`}
          >
            {appointment.status}
          </span>
        </div>
      </div>

      {/* Appointment information */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="space-y-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-bold text-slate-800">
            Appointment Information
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <CalendarDays className="mt-1 text-emerald-600" />
              <div>
                <p className="text-xs text-slate-400">Date</p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {formatDate(appointment.date)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-1 text-emerald-600" />
              <div>
                <p className="text-xs text-slate-400">Time</p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {appointment.time}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              {appointment.mode === "Virtual" ? (
                <Video className="mt-1 text-emerald-600" />
              ) : (
                <MapPin className="mt-1 text-emerald-600" />
              )}

              <div>
                <p className="text-xs text-slate-400">
                  Appointment Mode
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {appointment.mode}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CalendarDays className="mt-1 text-emerald-600" />
              <div>
                <p className="text-xs text-slate-400">
                  Appointment Type
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {appointment.type}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h3 className="font-semibold text-slate-800">
              Appointment Notes
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {appointment.notes || "No notes provided."}
            </p>
          </div>
        </section>

        {/* Patient information */}
        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <User size={23} />
            </div>

            <div>
              <h2 className="font-bold text-slate-800">
                {appointment.patientName}
              </h2>
              <p className="text-xs text-slate-400">
                {appointment.patientId}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4 border-t border-slate-100 pt-5">
            <div>
              <p className="text-xs text-slate-400">Email</p>
              <p className="mt-1 break-all text-sm text-slate-700">
                {patient?.email || "Not shared"}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">Phone</p>
              <p className="mt-1 text-sm text-slate-700">
                {patient?.phone || "Not shared"}
              </p>
            </div>

            <Link
              to={`/doctor/patients/${appointment.patientId}`}
              className="inline-flex w-full items-center justify-center rounded-xl border border-emerald-200 px-4 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
            >
              View Patient Profile
            </Link>
          </div>
        </section>
      </div>

      {/* Appointment actions */}
      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-800">
          Manage Appointment
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Update the status or change the scheduled date and time.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          {appointment.status === "pending" && (
            <>
              <button
                type="button"
                onClick={() => handleStatus("confirmed")}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <CheckCircle size={17} />
                Confirm Appointment
              </button>

              <button
                type="button"
                onClick={() => handleStatus("declined")}
                className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-100"
              >
                <XCircle size={17} />
                Decline Appointment
              </button>
            </>
          )}

          {canReschedule && (
            <button
              type="button"
              onClick={() => setShowReschedule((previous) => !previous)}
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              {showReschedule ? "Close Reschedule" : "Reschedule"}
            </button>
          )}

          {appointment.status === "confirmed" && (
            <button
              type="button"
              onClick={() => handleStatus("completed")}
              className="rounded-xl bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-100"
            >
              Mark as Completed
            </button>
          )}
        </div>

        {/* Reschedule form */}
        {showReschedule && canReschedule && (
          <form
            onSubmit={handleReschedule}
            className="mt-6 grid grid-cols-1 gap-4 rounded-xl bg-slate-50 p-5 sm:grid-cols-2"
          >
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                New Date
              </label>
              <input
                type="date"
                value={date}
                min={new Date().toLocaleDateString("en-CA")}
                onChange={(event) => setDate(event.target.value)}
                required
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                New Time
              </label>
              <input
                type="time"
                value={time}
                onChange={(event) => setTime(event.target.value)}
                required
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Save New Appointment Time
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
