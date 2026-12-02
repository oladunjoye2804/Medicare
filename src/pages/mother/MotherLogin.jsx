
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import AuthLayout from "../../layouts/AuthLayout";
import toast from "react-hot-toast";

function MotherLogin() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = form.email.trim().toLowerCase();
    setLoading(true);

    window.setTimeout(() => {
      let savedAccount = null;
      let invalidAccountData = false;
      try {
        savedAccount = JSON.parse(localStorage.getItem("motherAccount") || "null");
      } catch {
        invalidAccountData = true;
      }

      const isDemoAccount =
        email === "demo@pregnantcare.com" &&
        form.password === "Password123";

      const isSavedAccount =
        savedAccount &&
        typeof savedAccount.email === "string" &&
        savedAccount.email.toLowerCase() === email &&
        savedAccount.password === form.password;

      if (!isDemoAccount && !isSavedAccount) {
        setLoading(false);
        toast.error(
          invalidAccountData
            ? "Saved account data is invalid. Use the demo account or register again."
            : "Email or password is incorrect."
        );
        return;
      }

      const accountName = isSavedAccount
        ? savedAccount.fullName
        : "Sarah";

      localStorage.setItem("motherSession", "active");
      localStorage.setItem("motherName", accountName);
      localStorage.setItem("motherEmail", email);

      toast.success(`Welcome back, ${accountName}!`);
      navigate("/mother/dashboard");
      setLoading(false);
    }, 650);
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Login to access your Pregnant Care account."
    >

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-xl border border-green-100 bg-[#F4F8F4] px-4 py-3 text-xs leading-5 text-gray-600">
          <span className="font-bold text-[#174C38]">Demo access:</span>{" "}
          demo@pregnantcare.com · Password123
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            Email Address
          </label>

          <div className="relative">
            <Mail className="absolute left-3 top-3.5 text-gray-400" size={19} />

            <input
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              placeholder="Enter your email"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 pl-11 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
              autoComplete="email"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            Password
          </label>

          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-gray-400" size={19} />

            <input
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              placeholder="Enter your password"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 pl-11 pr-12 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
              autoComplete="current-password"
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

        <div className="flex justify-end">
          <Link
            to="/mother/forgot-password"
            className="text-sm text-green-800 font-semibold"
          >
            Forgot Password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-800 text-white py-4 rounded-xl font-bold hover:bg-green-900 transition disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Signing you in..." : "Login to Account"}
        </button>

      </form>

      <div className="text-center text-sm text-gray-500 mt-7">
        Don't have an account?{" "}
        <Link
          to="/mother/register"
          className="text-green-800 font-bold"
        >
          Register
        </Link>
      </div>

    </AuthLayout>
  );
}

export default MotherLogin;