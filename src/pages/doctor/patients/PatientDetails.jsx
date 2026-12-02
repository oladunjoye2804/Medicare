
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  CalendarDays,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { useDoctor } from "../../../contexts/DoctorContext";

export default function PatientDetails() {
  const { id } = useParams();
  const { getPatientById } = useDoctor();

  const patient = getPatientById(id);

  if (!patient) {
    return (
      <div className="rounded-2xl border border-slate-100 bg-white p-10 text-center">
        <UserRound size={40} className="mx-auto text-slate-300" />
        <h2 className="mt-4 text-xl font-bold text-slate-800">
          Patient Not Found
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          This patient does not exist in the demonstration records.
        </p>
        <Link
          to="/doctor/patients"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600"
        >
          <ArrowLeft size={16} />
          Back to Patients
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to="/doctor/patients"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-emerald-600"
      >
        <ArrowLeft size={17} />
        Back to Patients
      </Link>

      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-3xl font-bold text-emerald-700">
            {(patient.fullName || "P").charAt(0).toUpperCase()}
          </div>

          <div className="flex-1">
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              {patient.status}
            </span>

            <h1 className="mt-3 text-2xl font-bold text-slate-800">
              {patient.fullName}
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Patient ID: {patient.id}
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">
            <ShieldCheck size={19} />
            Connected
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 className="mb-5 font-semibold text-slate-800">
            Contact Information
          </h2>

          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <Mail className="text-emerald-600" size={20} />
              <div>
                <p className="text-xs text-slate-400">Email</p>
                <p className="break-all text-sm font-medium text-slate-700">
                  {patient.email}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="text-emerald-600" size={20} />
              <div>
                <p className="text-xs text-slate-400">Phone</p>
                <p className="text-sm font-medium text-slate-700">
                  {patient.phone}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 className="mb-5 font-semibold text-slate-800">
            Shared Pregnancy Overview
          </h2>

          <div className="space-y-4">
            <div className="flex justify-between gap-3 text-sm">
              <span className="text-slate-500">Pregnancy Week</span>
              <span className="font-semibold text-slate-800">
                {patient.pregnancyWeek
                  ? `Week ${patient.pregnancyWeek}`
                  : "Not shared"}
              </span>
            </div>

            <div className="flex justify-between gap-3 text-sm">
              <span className="text-slate-500">Expected Delivery</span>
              <span className="font-semibold text-slate-800">
                {patient.expectedDelivery || "Not shared"}
              </span>
            </div>

            <div className="flex justify-between gap-3 text-sm">
              <span className="text-slate-500">Blood Group</span>
              <span className="font-semibold text-slate-800">
                {patient.bloodGroup || "Not shared"}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-slate-800">
          Appointment Information
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-slate-500">
              <CalendarDays size={18} />
              <span className="text-sm">Last Appointment</span>
            </div>
            <p className="mt-3 font-semibold text-slate-800">
              {patient.lastAppointment || "No appointment recorded"}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-slate-500">
              <CalendarDays size={18} />
              <span className="text-sm">Next Appointment</span>
            </div>
            <p className="mt-3 font-semibold text-slate-800">
              {patient.nextAppointment || "Not scheduled"}
            </p>
          </div>
        </div>
      </section>

      <div className="rounded-xl border border-amber-100 bg-amber-50 p-4 text-sm leading-6 text-amber-800">
        This is demonstration information. Real patient records must only
        be displayed after appropriate consent and access authorization.
      </div>
    </div>
  );
}
