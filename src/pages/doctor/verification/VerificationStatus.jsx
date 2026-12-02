
import { Link, useNavigate } from "react-router-dom";
import {
  Clock,
  CheckCircle,
  XCircle,
  FileCheck,
  LogOut,
  RefreshCw,
} from "lucide-react";
import AuthLayout from "../../../layouts/AuthLayout";
import { useDoctor } from "../../../contexts/DoctorContext";
import toast from "react-hot-toast";

export default function VerificationStatus() {
  const { doctor, logout } = useDoctor();
  const navigate = useNavigate();

  if (!doctor) {
    return (
      <AuthLayout
        title="Login Required"
        subtitle="Please log in to check your verification status."
      >
        <Link
          to="/doctor/login"
          className="block text-center bg-emerald-600 text-white py-3 rounded-xl"
        >
          Go to Login
        </Link>
      </AuthLayout>
    );
  }

  const status = doctor.verificationStatus || "not_submitted";

  const statusDetails = {
    not_submitted: {
      title: "Verification Not Submitted",
      description:
        "You have not submitted your professional verification application yet.",
      icon: FileCheck,
      color: "text-slate-600",
      background: "bg-slate-100",
    },
    pending: {
      title: "Application Under Review",
      description:
        "Your application has been submitted and is waiting for administrative review.",
      icon: Clock,
      color: "text-amber-700",
      background: "bg-amber-100",
    },
    approved: {
      title: "Verification Approved",
      description:
        "Your professional verification has been approved.",
      icon: CheckCircle,
      color: "text-emerald-700",
      background: "bg-emerald-100",
    },
    rejected: {
      title: "Application Requires Attention",
      description:
        "Your application was not approved. Review the feedback and submit the required corrections.",
      icon: XCircle,
      color: "text-red-700",
      background: "bg-red-100",
    },
  };

  const currentStatus =
    statusDetails[status] || statusDetails.not_submitted;

  const StatusIcon = currentStatus.icon;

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
    <AuthLayout
      title="Verification Status"
      subtitle="Track the progress of your professional application."
    >
      <div className="text-center">
        <div
          className={`w-20 h-20 rounded-full ${currentStatus.background} ${currentStatus.color} flex items-center justify-center mx-auto mb-5`}
        >
          <StatusIcon size={38} />
        </div>

        <h2 className="text-xl font-bold text-slate-800">
          {currentStatus.title}
        </h2>

        <p className="text-sm text-slate-500 mt-3 leading-6">
          {currentStatus.description}
        </p>
      </div>

      <div className="mt-8 border border-slate-100 rounded-xl p-4 space-y-3">
        <div className="flex justify-between gap-4 text-sm">
          <span className="text-slate-500">Doctor Name</span>
          <span className="font-medium text-slate-800 text-right">
            {doctor.fullName}
          </span>
        </div>

        <div className="flex justify-between gap-4 text-sm">
          <span className="text-slate-500">Email</span>
          <span className="font-medium text-slate-800 text-right break-all">
            {doctor.email}
          </span>
        </div>

        <div className="flex justify-between gap-4 text-sm">
          <span className="text-slate-500">Specialty</span>
          <span className="font-medium text-slate-800 text-right">
            {doctor.specialty}
          </span>
        </div>

        <div className="flex justify-between gap-4 text-sm">
          <span className="text-slate-500">Application Status</span>
          <span className={`font-semibold capitalize ${currentStatus.color}`}>
            {status.replace("_", " ")}
          </span>
        </div>

        {doctor.verificationData?.submittedAt && (
          <div className="flex justify-between gap-4 text-sm">
            <span className="text-slate-500">Submitted</span>
            <span className="font-medium text-slate-800 text-right">
              {new Date(
                doctor.verificationData.submittedAt
              ).toLocaleDateString()}
            </span>
          </div>
        )}
      </div>

      {status === "not_submitted" && (
        <Link
          to="/doctor/verification"
          className="mt-6 flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold"
        >
          <FileCheck size={18} />
          Start Verification
        </Link>
      )}

      {status === "pending" && (
        <div className="mt-6 bg-amber-50 border border-amber-100 rounded-xl p-4 text-sm text-amber-800">
          Your application is awaiting review. The dashboard will become
          available after approval.
        </div>
      )}

      {status === "rejected" && (
        <Link
          to="/doctor/verification"
          className="mt-6 flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold"
        >
          <RefreshCw size={18} />
          Update and Resubmit
        </Link>
      )}

      {status === "approved" && (
        <>
          <div className="mt-6 bg-emerald-50 border border-emerald-100 rounded-xl p-4 text-sm text-emerald-800">
            Your account has passed the verification stage.
          </div>
          <Link
            to="/doctor/dashboard"
            className="mt-4 flex w-full items-center justify-center bg-emerald-600 py-3 rounded-xl font-semibold text-white"
          >
            Open Doctor Dashboard
          </Link>
        </>
      )}

      <button
        type="button"
        onClick={handleLogout}
        className="w-full mt-6 flex items-center justify-center gap-2 text-sm text-slate-500 hover:text-red-600"
      >
        <LogOut size={17} />
        Logout
      </button>
    </AuthLayout>
  );
}
