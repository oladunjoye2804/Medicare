
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FileText, Upload, ArrowLeft, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import AuthLayout from "../../../layouts/AuthLayout";
import { useDoctor } from "../../../contexts/DoctorContext";

export default function DoctorVerification() {
  const navigate = useNavigate();
  const { doctor, submitVerification } = useDoctor();

  const [formData, setFormData] = useState({
    registrationNumber: "",
    institution: "",
    qualification: "",
    yearsExperience: "",
    professionalBio: "",
  });

  const [licenseFile, setLicenseFile] = useState(null);
  const [certificateFile, setCertificateFile] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!doctor) {
    return (
      <AuthLayout
        title="Login Required"
        subtitle="Please log in to access doctor verification."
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e, setter) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Please select a PDF, JPG, or PNG file.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must not exceed 5MB.");
      e.target.value = "";
      return;
    }

    setter({
      name: file.name,
      type: file.type,
      size: file.size,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!licenseFile || !certificateFile) {
      toast.error("Please select both required documents.");
      return;
    }

    setLoading(true);
    try {
      const result = await submitVerification({
        ...formData,
        licenseDocument: licenseFile,
        certificateDocument: certificateFile,
      });

      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);
      navigate("/doctor/verification-status");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Professional Verification"
      subtitle="Submit your professional details for review."
    >
      <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-100 p-4">
        <div className="flex gap-3">
          <ShieldCheck className="text-emerald-600 shrink-0" size={23} />
          <div>
            <h3 className="font-semibold text-emerald-900">
              Verification Required
            </h3>
            <p className="text-sm text-emerald-800 mt-1">
              Your professional information will be reviewed before
              access to doctor services is granted.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Full Name
          </label>
          <input
            value={doctor.fullName}
            disabled
            className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-slate-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Professional Registration Number
          </label>
          <input
            name="registrationNumber"
            value={formData.registrationNumber}
            onChange={handleChange}
            placeholder="Enter registration number"
            required
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Institution / Training Institution
          </label>
          <input
            name="institution"
            value={formData.institution}
            onChange={handleChange}
            placeholder="Enter institution name"
            required
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Professional Qualification
          </label>
          <input
            name="qualification"
            value={formData.qualification}
            onChange={handleChange}
            placeholder="Enter qualification"
            required
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Years of Professional Experience
          </label>
          <input
            type="number"
            name="yearsExperience"
            value={formData.yearsExperience}
            onChange={handleChange}
            min="0"
            max="80"
            placeholder="Enter number of years"
            required
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Professional Biography
          </label>
          <textarea
            name="professionalBio"
            value={formData.professionalBio}
            onChange={handleChange}
            rows="4"
            placeholder="Briefly describe your professional background"
            required
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500 resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Professional License
          </label>
          <label className="flex items-center gap-3 border-2 border-dashed border-slate-200 rounded-xl p-4 cursor-pointer hover:border-emerald-500">
            <Upload className="text-emerald-600" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-700">
                Select license document
              </p>
              <p className="text-xs text-slate-400">
                PDF, JPG or PNG — maximum 5MB
              </p>
              {licenseFile && (
                <p className="text-xs text-emerald-700 mt-1 break-all">
                  {licenseFile.name}
                </p>
              )}
            </div>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              className="hidden"
              onChange={(e) => handleFileChange(e, setLicenseFile)}
            />
          </label>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Qualification Certificate
          </label>
          <label className="flex items-center gap-3 border-2 border-dashed border-slate-200 rounded-xl p-4 cursor-pointer hover:border-emerald-500">
            <FileText className="text-emerald-600" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-700">
                Select qualification certificate
              </p>
              <p className="text-xs text-slate-400">
                PDF, JPG or PNG — maximum 5MB
              </p>
              {certificateFile && (
                <p className="text-xs text-emerald-700 mt-1 break-all">
                  {certificateFile.name}
                </p>
              )}
            </div>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              className="hidden"
              onChange={(e) => handleFileChange(e, setCertificateFile)}
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition"
        >
          {loading ? "Submitting..." : "Submit for Verification"}
        </button>
      </form>

      <Link
        to="/doctor/verification-status"
        className="flex justify-center items-center gap-2 text-sm text-slate-500 mt-6 hover:text-emerald-600"
      >
        <ArrowLeft size={16} />
        View Verification Status
      </Link>
    </AuthLayout>
  );
}
