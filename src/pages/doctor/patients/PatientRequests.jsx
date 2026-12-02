
import {
  Check,
  X,
  UserRound,
  Clock,
  Inbox,
} from "lucide-react";
import toast from "react-hot-toast";
import { useDoctor } from "../../../contexts/DoctorContext";

export default function PatientRequests() {
  const {
    requests,
    acceptPatientRequest,
    declinePatientRequest,
  } = useDoctor();

  const pendingRequests = requests.filter(
    (request) => request.status === "pending"
  );

  const handleAccept = (id) => {
    const result = acceptPatientRequest(id);

    if (result.success) {
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  };

  const handleDecline = (id) => {
    const result = declinePatientRequest(id);

    if (result.success) {
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Patient Requests
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Review requests from mothers who want to connect with you.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">
              Pending Requests
            </p>
            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {pendingRequests.length}
            </h2>
          </div>

          <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
            <Inbox size={24} />
          </div>
        </div>
      </div>

      <section className="space-y-4">
        {pendingRequests.map((request) => (
          <div
            key={request.id}
            className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <UserRound size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800">
                    {request.patientName}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {request.patientEmail}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {request.message}
                  </p>

                  <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                    <Clock size={14} />
                    Requested: {request.requestedAt}
                  </div>
                </div>
              </div>

              <div className="flex gap-2 sm:shrink-0">
                <button
                  type="button"
                  onClick={() => handleAccept(request.id)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 sm:flex-none"
                >
                  <Check size={17} />
                  Accept
                </button>

                <button
                  type="button"
                  onClick={() => handleDecline(request.id)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-100 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 sm:flex-none"
                >
                  <X size={17} />
                  Decline
                </button>
              </div>
            </div>
          </div>
        ))}

        {pendingRequests.length === 0 && (
          <div className="rounded-2xl border border-slate-100 bg-white px-5 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <Inbox size={30} />
            </div>

            <h3 className="mt-4 font-semibold text-slate-700">
              No pending requests
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              New patient connection requests will appear here.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
