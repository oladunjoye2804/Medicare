import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    let messages;
    try {
      messages = JSON.parse(
        localStorage.getItem("pregnantCareMessages") || "[]"
      );
    } catch {
      toast.error("Could not save your message in this browser.");
      return;
    }

    messages.unshift({
      ...form,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    });

    try {
      localStorage.setItem(
        "pregnantCareMessages",
        JSON.stringify(messages.slice(0, 20))
      );
    } catch {
      toast.error("Could not save your message in this browser.");
      return;
    }

    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:support@pregnantcare.com?subject=${subject}&body=${body}`;
    toast.success("Your email app is opening with your message.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="bg-[#f3f7f2] px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#174c38] hover:underline"
          >
            <ArrowLeft size={17} />
            Back to home
          </Link>
          <div className="mt-8 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[3px] text-green-700">
              Contact Pregnant Care
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-[#173e30] sm:text-5xl">
              We’re here to support you.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600">
              Have a question about your account or need help using the
              platform? Send our support team a message and we’ll help you
              find the next step.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-stretch gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="relative min-h-[420px] overflow-hidden rounded-[28px] bg-[#174c38] p-7 text-white sm:p-10">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85"
              alt="Healthcare team ready to support mothers"
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#174c38] via-[#174c38]/80 to-[#174c38]/40" />
            <div className="relative flex h-full flex-col justify-end">
              <span className="text-xs font-bold uppercase tracking-[3px] text-green-200">
                Get in touch
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-tight">
                Your care journey matters to us.
              </h2>
              <p className="mt-4 text-sm leading-7 text-green-100">
                Our support team can help with account questions, platform
                guidance and general enquiries.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href="mailto:support@pregnantcare.com"
                  className="flex items-center gap-3 text-sm font-semibold"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <Mail size={18} />
                  </span>
                  support@pregnantcare.com
                </a>
                <p className="flex items-center gap-3 text-sm font-semibold">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <Clock3 size={18} />
                  </span>
                  Email support available anytime
                </p>
                <p className="flex items-center gap-3 text-sm font-semibold">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <MapPin size={18} />
                  </span>
                  Supporting mothers wherever you are
                </p>
              </div>
            </div>
          </aside>

          <form
            onSubmit={handleSubmit}
            className="rounded-[28px] border border-green-100 bg-[#f8faf7] p-6 sm:p-8 lg:p-10"
          >
            <h2 className="text-2xl font-bold text-[#173e30]">
              Send us a message
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Fill out the form. We’ll prepare an email to our support team
              with your message.
            </p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <label className="text-xs font-bold text-gray-700">
                Full name
                <input
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={updateField}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm font-normal outline-none transition focus:border-[#174c38] focus:ring-2 focus:ring-green-100"
                />
              </label>

              <label className="text-xs font-bold text-gray-700">
                Email address
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={updateField}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm font-normal outline-none transition focus:border-[#174c38] focus:ring-2 focus:ring-green-100"
                />
              </label>

              <label className="text-xs font-bold text-gray-700 sm:col-span-2">
                Subject
                <input
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={updateField}
                  placeholder="How can we help?"
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm font-normal outline-none transition focus:border-[#174c38] focus:ring-2 focus:ring-green-100"
                />
              </label>

              <label className="text-xs font-bold text-gray-700 sm:col-span-2">
                Message
                <textarea
                  name="message"
                  rows={6}
                  required
                  value={form.message}
                  onChange={updateField}
                  placeholder="Write your message..."
                  className="mt-2 w-full resize-y rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm font-normal outline-none transition focus:border-[#174c38] focus:ring-2 focus:ring-green-100"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174c38] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#103b2b]"
              >
                Send us an email
                <Send size={17} />
              </button>
              <p className="text-xs leading-5 text-gray-500">
                This opens your email app so you can review and send the message.
              </p>
            </div>

            <Link
              to="/"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#174c38] hover:underline"
            >
              Return to Pregnant Care
              <ArrowRight size={16} />
            </Link>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default ContactPage;
