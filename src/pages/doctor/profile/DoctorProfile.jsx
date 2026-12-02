import { useState } from "react";
import { Mail, Phone, Building2, GraduationCap, ShieldCheck, Save } from "lucide-react";
import toast from "react-hot-toast";
import { useDoctor } from "../../../contexts/DoctorContext";

export default function DoctorProfile() {
  const { doctor, updateProfile } = useDoctor();
  const [form, setForm] = useState({
    fullName: doctor?.fullName || "",
    email: doctor?.email || "",
    phone: doctor?.phone || "",
    specialty: doctor?.specialty || "",
    qualification: doctor?.qualification || doctor?.verificationData?.qualification || "",
    clinicName: doctor?.clinicName || "",
  });

  const update = (field, value) =>
    setForm((previous) => ({ ...previous, [field]: value }));

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-emerald-600">Professional account</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">Doctor Profile</h1>
        <p className="mt-2 text-sm text-slate-500">Review and update your professional information.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[320px_1fr]">
        <section className="h-fit rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100 text-3xl font-bold text-emerald-700">
              {doctor?.fullName?.charAt(0)?.toUpperCase() || "D"}
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-800">{doctor?.fullName}</h2>
            <p className="mt-1 text-sm text-emerald-600">{doctor?.specialty}</p>
            <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold capitalize text-emerald-700">
              <ShieldCheck size={15} /> {doctor?.verificationStatus?.replace("_", " ") || "Not submitted"}
            </span>
          </div>
          <div className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-sm text-slate-500">
            <p className="flex items-center gap-2"><Mail size={16} /> {doctor?.email}</p>
            <p className="flex items-center gap-2"><Phone size={16} /> {doctor?.phone || "Not provided"}</p>
            <p className="flex items-center gap-2"><Building2 size={16} /> {doctor?.clinicName || "Not provided"}</p>
            <p className="flex items-center gap-2"><GraduationCap size={16} /> {doctor?.qualification || "Not provided"}</p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="font-semibold text-slate-800">Edit Professional Information</h2>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const result = updateProfile(form);
              if (!result.success) toast.error(result.message);
              else toast.success(result.message);
            }}
            className="mt-5 grid gap-4 sm:grid-cols-2"
          >
            {[
              ["fullName", "Full name", "text"],
              ["email", "Email address", "email"],
              ["phone", "Phone number", "tel"],
              ["specialty", "Specialization", "text"],
              ["qualification", "Professional qualifications", "text"],
              ["clinicName", "Clinic or hospital", "text"],
            ].map(([key, label, type]) => (
              <label key={key} className="text-sm font-medium text-slate-700">
                {label}
                <input
                  type={type}
                  value={form[key]}
                  onChange={(event) => update(key, event.target.value)}
                  required={["fullName", "email", "specialty"].includes(key)}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                />
              </label>
            ))}
            <div className="sm:col-span-2">
              <button className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700">
                <Save size={17} /> Save Profile
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
