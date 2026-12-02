
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Users,
  Eye,
  UserPlus,
  ChevronRight,
  X,
} from "lucide-react";
import { useDoctor } from "../../../contexts/DoctorContext";

export default function MyPatients() {
  const { patients = [], requests = [] } = useDoctor();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const pendingRequests = requests.filter(
    (request) => request.status === "pending"
  ).length;

  const connectedPatients = patients.filter(
    (patient) => patient.status === "Connected"
  ).length;

  const filteredPatients = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    return patients.filter((patient) => {
      const matchesSearch =
        (patient.fullName || "").toLowerCase().includes(searchTerm) ||
        (patient.email || "").toLowerCase().includes(searchTerm) ||
        (patient.id || "").toLowerCase().includes(searchTerm);

      const matchesFilter =
        filter === "All" || patient.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [patients, search, filter]);

  return (
    <div className="space-y-7">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            My Patients
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            View and manage your connected patients.
          </p>
        </div>

        <Link
          to="/doctor/patient-requests"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          <UserPlus size={18} />
          Patient Requests
          {pendingRequests > 0 && (
            <span className="rounded-full bg-white px-2 py-0.5 text-xs text-emerald-700">
              {pendingRequests}
            </span>
          )}
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total Patients</p>
            <Users className="text-emerald-600" size={21} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-slate-800">
            {patients.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Connected Patients</p>
          <h2 className="mt-3 text-3xl font-bold text-emerald-600">
            {connectedPatients}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Pending Requests</p>
          <h2 className="mt-3 text-3xl font-bold text-amber-600">
            {pendingRequests}
          </h2>
        </div>
      </div>

      {/* Patient list */}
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
              placeholder="Search by name, email or patient ID..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
          >
            <option value="All">All Patients</option>
            <option value="Connected">Connected</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
                <th className="px-4 py-4 font-semibold">Patient</th>
                <th className="px-4 py-4 font-semibold">Patient ID</th>
                <th className="px-4 py-4 font-semibold">Pregnancy Week</th>
                <th className="px-4 py-4 font-semibold">Status</th>
                <th className="px-4 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredPatients.map((patient) => (
                <tr
                  key={patient.id}
                  className="border-b border-slate-50 last:border-0 hover:bg-slate-50"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-700">
                        {(patient.fullName || "P").charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {patient.fullName}
                        </p>
                        <p className="text-xs text-slate-400">
                          {patient.email || "No email provided"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4 text-sm text-slate-500">
                    {patient.id}
                  </td>

                  <td className="px-4 py-4 text-sm text-slate-500">
                    {patient.pregnancyWeek
                      ? `Week ${patient.pregnancyWeek}`
                      : "Not shared"}
                  </td>

                  <td className="px-4 py-4">
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      {patient.status || "Connected"}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-right">
                    <Link
                      to={`/doctor/patients/${patient.id}`}
                      className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold text-emerald-600 transition hover:bg-emerald-50"
                    >
                      <Eye size={15} />
                      View
                      <ChevronRight size={14} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPatients.length === 0 && (
          <div className="py-12 text-center">
            <Users size={35} className="mx-auto text-slate-300" />

            <p className="mt-3 font-semibold text-slate-700">
              No patients found
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Try another search term or change the filter.
            </p>

            {(search || filter !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setFilter("All");
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-emerald-600 hover:bg-emerald-50"
              >
                <X size={15} />
                Clear filters
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
