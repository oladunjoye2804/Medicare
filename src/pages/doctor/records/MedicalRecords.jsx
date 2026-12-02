
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Search,
  Plus,
  Eye,
  Pencil,
  CalendarDays,
  Users,
} from "lucide-react";
import { useDoctor } from "../../../contexts/DoctorContext";

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function MedicalRecords() {
  const { medicalRecords = [] } = useDoctor();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredRecords = useMemo(() => {
    const term = search.trim().toLowerCase();

    return medicalRecords.filter((record) => {
      const matchesSearch =
        record.patientName.toLowerCase().includes(term) ||
        record.title.toLowerCase().includes(term) ||
        record.id.toLowerCase().includes(term) ||
        record.patientId.toLowerCase().includes(term);

      const matchesFilter =
        filter === "All" || record.recordType === filter;

      return matchesSearch && matchesFilter;
    });
  }, [medicalRecords, search, filter]);

  const uniquePatients = new Set(
    medicalRecords.map((record) => record.patientId)
  ).size;

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Medical Records
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage and review your connected patients' records.
          </p>
        </div>

        <Link
          to="/doctor/records/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          <Plus size={18} />
          Add New Record
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <FileText className="text-emerald-600" size={22} />
          <p className="mt-3 text-sm text-slate-500">Total Records</p>
          <h2 className="mt-1 text-3xl font-bold text-slate-800">
            {medicalRecords.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <Users className="text-blue-600" size={22} />
          <p className="mt-3 text-sm text-slate-500">Patients With Records</p>
          <h2 className="mt-1 text-3xl font-bold text-slate-800">
            {uniquePatients}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <CalendarDays className="text-amber-600" size={22} />
          <p className="mt-3 text-sm text-slate-500">Record Types</p>
          <h2 className="mt-1 text-3xl font-bold text-slate-800">
            {new Set(medicalRecords.map((r) => r.recordType)).size}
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
              placeholder="Search patient, record title or ID..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-emerald-500"
            />
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
          >
            <option value="All">All Record Types</option>
            <option value="Consultation">Consultation</option>
            <option value="Follow-up">Follow-up</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
                <th className="px-4 py-4">Record</th>
                <th className="px-4 py-4">Patient</th>
                <th className="px-4 py-4">Type</th>
                <th className="px-4 py-4">Date</th>
                <th className="px-4 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map((record) => (
                <tr
                  key={record.id}
                  className="border-b border-slate-50 hover:bg-slate-50"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <FileText size={19} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {record.title}
                        </p>
                        <p className="text-xs text-slate-400">
                          {record.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <p className="text-sm font-semibold text-slate-700">
                      {record.patientName}
                    </p>
                    <p className="text-xs text-slate-400">
                      {record.patientId}
                    </p>
                  </td>

                  <td className="px-4 py-4 text-sm text-slate-500">
                    {record.recordType}
                  </td>

                  <td className="px-4 py-4 text-sm text-slate-500">
                    {formatDate(record.date)}
                  </td>

                  <td className="px-4 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link
                        to={`/doctor/records/${record.id}`}
                        className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-50"
                        title="View record"
                      >
                        <Eye size={17} />
                      </Link>

                      <Link
                        to={`/doctor/records/${record.id}/edit`}
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                        title="Edit record"
                      >
                        <Pencil size={17} />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredRecords.length === 0 && (
          <div className="py-12 text-center">
            <FileText size={36} className="mx-auto text-slate-300" />
            <h3 className="mt-3 font-semibold text-slate-700">
              No records found
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Try another search or add a new record.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
