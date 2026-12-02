
import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import toast from "react-hot-toast";
import { useDoctor } from "../../../contexts/DoctorContext";

const initialForm = {
  patientId: "",
  title: "",
  recordType: "Consultation",
  date: new Date().toLocaleDateString("en-CA"),
  summary: "",
};

export default function MedicalRecordForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    patients = [],
    medicalRecords = [],
    addMedicalRecord,
    updateMedicalRecord,
  } = useDoctor();

  const editing = Boolean(id);
  const record = editing
    ? medicalRecords.find((item) => item.id === id)
    : null;

  useEffect(() => {
    if (editing && !record) {
      toast.error("Medical record not found.");
      navigate("/doctor/records");
    }
  }, [editing, id, navigate, record]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));

    const result = editing
      ? updateMedicalRecord(id, form)
      : addMedicalRecord(form);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);
    navigate("/doctor/records");
  };

  if (editing && !record) {
    return null;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          to="/doctor/records"
          className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-emerald-600"
        >
          <ArrowLeft size={17} />
          Back to Medical Records
        </Link>

        <h1 className="text-2xl font-bold text-slate-800">
          {editing ? "Edit Medical Record" : "Add Medical Record"}
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          {editing
            ? "Update the selected record."
            : "Create a new record for a connected patient."}
        </p>
      </div>

      <form
        key={id || "new"}
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
      >
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Select Patient
          </label>

          <select
            name="patientId"
            defaultValue={record?.patientId || initialForm.patientId}
            required
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
          >
            <option value="">Choose a connected patient</option>

            {patients.map((patient) => (
              <option key={patient.id} value={patient.id}>
                {patient.fullName} ({patient.id})
              </option>
            ))}
          </select>

          {patients.length === 0 && (
            <p className="mt-2 text-xs text-amber-600">
              You need a connected patient before creating a record.
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Record Title
          </label>
          <input
            name="title"
            defaultValue={record?.title || initialForm.title}
            required
            placeholder="Enter record title"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Record Type
            </label>

            <select
              name="recordType"
              defaultValue={record?.recordType || initialForm.recordType}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
            >
              <option value="Consultation">Consultation</option>
              <option value="Follow-up">Follow-up</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Record Date
            </label>

            <input
              type="date"
              name="date"
              defaultValue={record?.date || initialForm.date}
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Record Summary
          </label>

          <textarea
            name="summary"
            defaultValue={record?.summary || initialForm.summary}
            required
            rows={6}
            placeholder="Enter the appropriate record summary..."
            className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
          <Link
            to="/doctor/records"
            className="rounded-xl border border-slate-200 px-5 py-3 text-center text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={patients.length === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={17} />
            {editing ? "Save Changes" : "Save Record"}
          </button>
        </div>
      </form>
    </div>
  );
}
