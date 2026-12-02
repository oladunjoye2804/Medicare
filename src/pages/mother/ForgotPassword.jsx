
import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import AuthLayout from "../../layouts/AuthLayout";
import toast from "react-hot-toast";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const savedAccount = JSON.parse(
      localStorage.getItem("motherAccount") || "null"
    );

    const requestedEmail = email.trim().toLowerCase();
    const accountExists =
      requestedEmail === "demo@pregnantcare.com" ||
      (savedAccount &&
        savedAccount.email.toLowerCase() === requestedEmail);

    window.setTimeout(() => {
      setLoading(false);

      if (!accountExists) {
        toast.error("No account was found for that email.");
        return;
      }

      toast.success("Password recovery instructions have been prepared.");
    }, 600);
  };

  return (
    <AuthLayout
      title="Forgot Password?"
      subtitle="Enter your email address to begin account recovery."
    >

      <form onSubmit={handleSubmit} className="space-y-6">

        <div>
          <label className="block text-sm font-semibold mb-2">
            Email Address
          </label>

          <div className="relative">
            <Mail className="absolute left-3 top-3.5 text-gray-400" size={19} />

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 pl-11 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-800 text-white py-4 rounded-xl font-bold hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Checking account..." : "Recover Account"}
        </button>

      </form>

      <p className="text-center mt-7 text-sm">
        <Link
          to="/mother/login"
          className="font-bold text-green-800"
        >
          Back to Login
        </Link>
      </p>

    </AuthLayout>
  );
}

export default ForgotPassword;
