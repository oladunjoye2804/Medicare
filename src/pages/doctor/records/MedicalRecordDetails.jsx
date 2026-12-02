
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, FileText, Pencil, CalendarDays } from "lucide-react";
import { useDoctor } from "../../../contexts/DoctorContext";

export default function MedicalRecordDetails() {
  const { id } = useParams();
  const { getMedicalRecordById } = useDoctor();

  const record = getMedicalRecordById(id);

  if (!record) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
        <FileText size={38} className="mx-auto text-slate-300" />
        <h2 className="mt-4 text-xl font-bold text-slate-800">
          Record not found
        </h2>
        <Link
          to="/doctor/records"
          className="mt-5 inline-block rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white"
        >
          Back to Records
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        to="/doctor/records"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-emerald-600"
      >
        <ArrowLeft size={17} />
        Back to Records
      </Link>

      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <FileText size={24} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-slate-800">
                {record.title}
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                Record ID: {record.id}
              </p>
            </div>
          </div>

          <Link
            to={`/doctor/records/${record.id}/edit`}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <Pencil size={16} />
            Edit Record
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 border-y border-slate-100 py-6 sm:grid-cols-2">
          <div>
            <p className="text-xs text-slate-400">Patient</p>
            <p className="mt-1 font-semibold text-slate-800">
              {record.patientName}
            </p>
            <p className="text-xs text-slate-400">
              {record.patientId}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400">Record Type</p>
            <p className="mt-1 font-semibold text-slate-800">
              {record.recordType}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400">Record Date</p>
            <p className="mt-1 flex items-center gap-2 font-semibold text-slate-800">
              <CalendarDays size={16} className="text-emerald-600" />
              {new Date(`${record.date}T00:00:00`).toLocaleDateString(
                "en-GB",
                {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }
              )}
            </p>
          </div>
        </div>

        <div className="pt-6">
          <h2 className="font-bold text-slate-800">
            Record Summary
          </h2>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600">
            {record.summary}
          </p>
        </div>
      </section>
    </div>
  );
}
