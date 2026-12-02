
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, UserRound, Mail, Phone, Lock } from "lucide-react";
import AuthLayout from "../../layouts/AuthLayout";
import toast from "react-hot-toast";
import { useAuth } from "../../contexts/AuthContext";
import {
  createAccount,
  getFirebaseErrorMessage,
} from "../../services/firebaseAuth";

function MotherRegister() {
  const navigate = useNavigate();
  const { refreshProfile } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    password: "",
    confirmPassword: "",
    acceptedTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password.length < 8) {
      toast.error("Password must contain at least 8 characters");
      return;
    }

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (!form.acceptedTerms) {
      toast.error("Please accept the terms and conditions");
      return;
    }

    setLoading(true);
    try {
      const profile = {
        role: "mother",
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        dateOfBirth: form.dateOfBirth,
      };
      const { user } = await createAccount({
        email: form.email,
        password: form.password,
        profile,
      });
      await refreshProfile(user.uid);
      localStorage.setItem("motherSession", "active");
      localStorage.setItem("motherName", profile.fullName);
      localStorage.setItem("motherEmail", user.email || form.email);
      localStorage.setItem(
        "motherAccount",
        JSON.stringify({ ...profile, email: user.email })
      );
      toast.success("Account created successfully!");
      navigate("/mother/dashboard");
    } catch (error) {
      toast.error(getFirebaseErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full border border-gray-200 rounded-xl px-4 py-3 pl-11 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 transition";

  return (
    <AuthLayout
      title="Create Your Account"
      subtitle="Join Pregnant Care and manage your maternal healthcare journey."
    >

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="block text-sm font-semibold mb-2">
            Full Name
          </label>

          <div className="relative">
            <UserRound className="absolute left-3 top-3.5 text-gray-400" size={19} />

            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={inputClass}
              autoComplete="name"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            Email Address
          </label>

          <div className="relative">
            <Mail className="absolute left-3 top-3.5 text-gray-400" size={19} />

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@email.com"
              className={inputClass}
              autoComplete="email"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            Phone Number
          </label>

          <div className="relative">
            <Phone className="absolute left-3 top-3.5 text-gray-400" size={19} />

            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              className={inputClass}
              autoComplete="tel"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            Date of Birth
          </label>

          <input
            type="date"
            name="dateOfBirth"
            value={form.dateOfBirth}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            Password
          </label>

          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-gray-400" size={19} />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Create a password"
              className={inputClass}
              autoComplete="new-password"
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3.5 text-gray-400"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            Confirm Password
          </label>

          <input
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
            autoComplete="new-password"
            required
          />
        </div>

        <label className="flex items-start gap-3 text-sm text-gray-600">
          <input
            type="checkbox"
            name="acceptedTerms"
            checked={form.acceptedTerms}
            onChange={handleChange}
            className="mt-1 accent-green-800"
          />

          <span>
            I agree to the terms of service and privacy policy.
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-800 text-white py-4 rounded-xl font-bold hover:bg-green-900 transition disabled:opacity-60"
        >
          {loading ? "Please wait..." : "Create Account"}
        </button>

      </form>

      <p className="text-center text-sm text-gray-500 mt-7">
        Already have an account?{" "}
        <Link to="/mother/login" className="text-green-800 font-bold">
          Login
        </Link>
      </p>

    </AuthLayout>
  );
}

export default MotherRegister;