
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import {
  HeartPulse,
  CalendarDays,
  Stethoscope,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Users,
  Activity,
  Award,
  LockKeyhole
} from "lucide-react";

function LandingPage() {
  const services = [
    {
      icon: Stethoscope,
      title: "Find Your Doctor",
      description:
        "Browse the sample directory, compare specialties and locations, and keep the professionals you want to contact in one place.",
      details: ["Search by name, specialty or city", "View professional profile details", "Save doctors to your local care list"],
      path: "/mother/doctors",
    },
    {
      icon: CalendarDays,
      title: "Book Appointments",
      description:
        "Create appointment requests and keep track of their dates, times and current status from your mother account.",
      details: ["Choose a preferred date and time", "Review upcoming requests", "Cancel a request when plans change"],
      path: "/mother/appointments",
    },
    {
      icon: HeartPulse,
      title: "Pregnancy Tracking",
      description:
        "Record your own pregnancy details and journal entries so your information is organised in one convenient view.",
      details: ["Save your pregnancy details", "Keep personal journal entries", "Review general milestone information"],
      path: "/mother/tracker",
    },
    {
      icon: ShieldCheck,
      title: "Medical Records",
      description:
        "Keep a simple view of record information shared within this demonstration and organise your care documents.",
      details: ["Review available record summaries", "See visit and consultation history", "Manage information in your account"],
      path: "/mother/records",
    }
  ];

  const benefits = [
    "Connect with verified healthcare professionals",
    "Manage your antenatal appointments",
    "Keep your pregnancy records organised",
    "Access your doctor's progress updates"
  ];

  return (
    <main className="w-full overflow-x-clip bg-white">
      <Navbar />

      {/* HERO SECTION */}
      <section id="home" className="scroll-mt-20 bg-[#f3f7f2]">
        <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

          <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-14">

            <div>
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/80 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-green-800 sm:text-xs">
                <HeartPulse size={14} />
                Maternal care, connected
              </span>

              <h1 className="text-[2.35rem] font-bold leading-[1.06] tracking-tight text-[#173e30] sm:text-5xl lg:text-[58px]">
                Every Mother
                <br />
                Deserves
                <span className="text-[#6b9878]"> Better Care.</span>
              </h1>

              <p className="mt-4 max-w-xl text-[15px] leading-7 text-gray-600 sm:mt-6 sm:text-base lg:text-lg lg:leading-8">
                Your pregnancy journey deserves attention, care and
                professional support. Connect with verified doctors,
                manage appointments and keep track of your progress
                with Pregnant Care.
              </p>

              <div className="mt-6 flex flex-col items-stretch gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">

                <a
                  href="/mother/register"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#174c38] px-6 py-3.5 font-semibold text-white shadow-lg shadow-green-900/10 transition hover:bg-[#103b2b] sm:rounded-full sm:px-7 sm:py-4"
                >
                  Get Started
                  <ArrowRight size={19} />
                </a>

                <a
                  href="#services"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 font-semibold text-[#174c38] transition hover:bg-white sm:rounded-full sm:py-4"
                >
                  Learn More
                  <ArrowRight size={18} />
                </a>

              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-green-100 pt-5 sm:mt-10 sm:gap-5 sm:pt-7">

                <div className="rounded-xl bg-white/70 p-3 sm:bg-transparent sm:p-0">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="shrink-0 text-green-700" size={18} />
                    <span className="text-xs font-bold leading-4 text-gray-800 sm:text-sm">
                      Verified Doctors
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-4 text-gray-500 sm:text-sm">
                    Professional care connections
                  </p>
                </div>

                <div className="rounded-xl bg-white/70 p-3 sm:bg-transparent sm:p-0">
                  <div className="flex items-center gap-2">
                    <HeartPulse className="shrink-0 text-green-700" size={18} />
                    <span className="text-xs font-bold leading-4 text-gray-800 sm:text-sm">
                      Pregnancy Support
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-4 text-gray-500 sm:text-sm">
                    Care throughout your journey
                  </p>
                </div>

              </div>
            </div>

            {/* HERO IMAGE */}
            <div className="relative">

              <div className="absolute -right-5 -top-8 h-40 w-40 rounded-full bg-green-200/50 blur-3xl"></div>

              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=1000"
                  alt="Healthcare professional"
                  className="aspect-[5/4] max-h-[520px] w-full rounded-2xl object-cover shadow-xl sm:aspect-[5/4] sm:rounded-3xl lg:aspect-[4/5]"
                />

                <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-white p-3.5 shadow-lg sm:bottom-6 sm:left-8 sm:right-auto sm:max-w-sm sm:rounded-2xl sm:p-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-green-100 p-2.5 sm:p-3">
                      <HeartPulse className="text-green-800" size={22} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-gray-900 sm:text-base">
                        Care That Matters
                      </p>
                      <p className="text-xs text-gray-500 sm:text-sm">
                        Your journey, supported.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="scroll-mt-20 px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16">

          <div className="relative pb-7 pr-4 sm:pb-10 sm:pr-10">
            <div className="overflow-hidden rounded-[28px] bg-green-50 shadow-xl shadow-green-950/[0.08]">
              <img
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=85"
                alt="A mother receiving a healthcare consultation"
                className="aspect-[4/3] w-full object-cover sm:aspect-[5/4]"
              />
            </div>
            <div className="absolute bottom-0 right-0 max-w-[205px] rounded-2xl border border-green-100 bg-white p-3.5 shadow-xl sm:max-w-[230px] sm:p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#174c38] text-white">
                  <HeartPulse size={21} />
                </div>
                <div>
                  <p className="text-xl font-bold text-[#174c38]">Care 24/7</p>
                  <p className="text-xs text-gray-500">Support at every step</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-green-700 sm:text-sm sm:tracking-widest">
              About Pregnant Care
            </span>

            <h2 className="mt-3 text-[1.7rem] font-bold leading-tight text-[#173e30] sm:mt-4 sm:text-3xl lg:text-4xl">
              Supporting Mothers Through Every Stage of Pregnancy
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:mt-6 sm:text-base sm:leading-8">
              Pregnant Care is a maternal healthcare platform designed
              to make pregnancy care more organised and accessible.
              We bring mothers and verified healthcare professionals
              together through one connected digital platform.
            </p>

            <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3 text-sm text-gray-700 sm:text-base">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-green-700" size={19} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-3 gap-2 border-t border-green-100 pt-5 sm:mt-9 sm:gap-3 sm:pt-7">
              <div>
                <p className="text-xl font-bold text-[#174c38] sm:text-2xl">1:1</p>
                <p className="mt-1 text-[10px] leading-4 text-gray-500 sm:text-xs sm:leading-5">Personal care experience</p>
              </div>
              <div>
                <p className="text-xl font-bold text-[#174c38] sm:text-2xl">Care</p>
                <p className="mt-1 text-[10px] leading-4 text-gray-500 sm:text-xs sm:leading-5">Built around mothers</p>
              </div>
              <div>
                <p className="text-xl font-bold text-[#174c38] sm:text-2xl">Secure</p>
                <p className="mt-1 text-[10px] leading-4 text-gray-500 sm:text-xs sm:leading-5">Private account space</p>
              </div>
            </div>

            <a
              href="/mother/register"
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 font-bold text-green-800 transition-all hover:gap-4 sm:mt-9 sm:w-auto sm:justify-start"
            >
              Join Pregnant Care
              <ArrowRight size={20} />
            </a>

            <div className="mt-6 rounded-2xl border border-green-100 bg-[#f7faf7] p-4 sm:mt-8 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-green-700">Our mission</p>
              <h3 className="mt-2 text-lg font-bold text-[#173e30]">Make pregnancy care easier to organise.</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                We bring everyday tools for mothers and healthcare professionals together, helping people keep appointments, profiles and shared updates in one place.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="scroll-mt-20 bg-[#f7f9f7] px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24">

        <div className="max-w-7xl mx-auto">

          <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10 lg:mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-green-700 sm:text-sm sm:tracking-widest">
              What We Offer
            </span>

            <h2 className="mt-3 text-[1.7rem] font-bold leading-tight text-[#173e30] sm:mt-4 sm:text-3xl lg:text-4xl">
              Healthcare Services Designed Around You
            </h2>

            <p className="mt-4 text-sm leading-6 text-gray-500 sm:mt-5 sm:text-base sm:leading-7">
              Everything you need to organise and manage your maternal
              healthcare journey.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7 lg:p-8"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 sm:mb-7 sm:h-14 sm:w-14 sm:rounded-2xl">
                    <Icon className="text-green-800" size={24} />
                  </div>

                  <h3 className="mb-3 text-lg font-bold text-gray-900 sm:mb-4 sm:text-xl">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-6 text-gray-500 sm:leading-7">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-gray-100 pt-4 sm:mt-5">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2 text-xs leading-5 text-gray-600">
                        <CheckCircle2 className="mt-0.5 shrink-0 text-green-700" size={15} />
                        {detail}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={service.path}
                    className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-bold text-green-800 sm:mt-6"
                  >
                    Explore feature
                    <ArrowRight size={17} />
                  </Link>
                </div>
              );
            })}

          </div>

          <div className="mt-6 grid overflow-hidden rounded-3xl bg-[#174c38] sm:mt-8 sm:rounded-[28px] lg:grid-cols-[0.85fr_1.15fr]">
            <img
              src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=85"
              alt="Mother supported by a healthcare professional"
              className="h-44 w-full object-cover sm:h-64 lg:h-full"
              loading="lazy"
            />
            <div className="p-5 text-white sm:p-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs font-semibold text-green-100">
                <LockKeyhole size={15} />
                One organised care journey
              </span>
              <h3 className="mt-5 text-2xl font-bold sm:text-3xl">
                Keep your healthcare details close and easy to manage.
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-green-100">
                Pregnancy tracking, appointment planning and medical document
                organisation work together in your private mother account.
              </p>
              <Link
                to="/mother/register"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#174c38]"
              >
                Open Your Account
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10 lg:mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-green-700 sm:text-sm sm:tracking-widest">
              Simple Process
            </span>

            <h2 className="mt-3 text-[1.7rem] font-bold leading-tight text-[#173e30] sm:mt-4 sm:text-3xl lg:text-4xl">
              Getting Started Is Easy
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3 md:gap-8">

            {[
              {
                number: "01",
                icon: Users,
                title: "Create Your Account",
                text: "Register as a mother and set up your pregnancy profile."
              },
              {
                number: "02",
                icon: Stethoscope,
                title: "Connect With a Doctor",
                text: "Explore verified doctors and request a connection."
              },
              {
                number: "03",
                icon: Activity,
                title: "Manage Your Care",
                text: "Manage visits and access your authorised pregnancy updates."
              }
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.number} className="relative rounded-2xl border border-gray-100 bg-white p-5 sm:rounded-3xl sm:p-8">
                  <span className="text-4xl font-bold text-green-100 sm:text-5xl">
                    {item.number}
                  </span>

                  <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 sm:mt-5 sm:h-14 sm:w-14">
                    <Icon className="text-green-800" size={27} />
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-gray-900 sm:mt-6 sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500 sm:mt-3 sm:text-base sm:leading-7">
                    {item.text}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* DOCTORS SECTION */}
      <section id="doctors" className="scroll-mt-20 bg-[#f3f7f2] px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12">

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-green-700 sm:text-sm sm:tracking-widest">
              Healthcare Professionals
            </span>

            <h2 className="mt-3 text-[1.7rem] font-bold leading-tight text-[#173e30] sm:mt-4 sm:text-3xl lg:text-4xl">
              A Better Connection Between Mothers and Doctors
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:mt-6 sm:text-base sm:leading-8">
              Mothers can explore the sample directory, review professional
              information and send a connection request. Doctors use a
              separate workspace to manage requests, appointments and
              information shared with connected patients.
            </p>

            <div className="mt-5 space-y-3 sm:mt-6">
              {[
                "Doctors submit professional information for review.",
                "Administrators approve or reject verification requests.",
                "Approved doctors can access patient-management features.",
              ].map((step) => (
                <div key={step} className="flex items-start gap-3 text-sm leading-5 text-gray-700 sm:leading-6">
                  <CheckCircle2 className="mt-1 shrink-0 text-green-700" size={18} />
                  <span>{step}</span>
                </div>
              ))}
            </div>

            <Link
              to="/doctor/signup"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-green-800 px-6 py-3.5 font-semibold text-white transition hover:bg-green-900 sm:mt-8 sm:w-auto sm:rounded-full sm:px-7 sm:py-4"
            >
              Join As A Doctor
              <ArrowRight size={19} />
            </Link>
          </div>

          <div className="rounded-3xl bg-white p-4 shadow-sm sm:p-8 lg:p-10">
            <div className="mb-4 grid grid-cols-1 gap-0 overflow-hidden rounded-2xl bg-[#174c38] sm:mb-5 sm:grid-cols-[1fr_130px] sm:gap-3">
              <div className="p-4 text-white sm:p-5">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1.5 text-[10px] font-bold">
                  <Award size={13} />
                  Professional care
                </span>
                <p className="mt-3 text-lg font-bold">Find the support that fits your journey.</p>
              </div>
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=85"
                alt="Pregnancy healthcare doctor"
                className="h-36 w-full object-cover sm:h-full sm:min-h-[150px]"
                loading="lazy"
              />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">

              <div className="rounded-2xl bg-green-50 p-5 sm:p-6">
                <ShieldCheck size={34} className="text-green-800" />
                <h3 className="font-bold text-gray-900 mt-5">
                  Verification
                </h3>
                <p className="text-sm text-gray-500 mt-2">
                  Professional details are submitted for administrator review before access is approved.
                </p>
              </div>

              <div className="rounded-2xl bg-[#fdf2f5] p-5 sm:p-6">
                <CalendarDays size={34} className="text-pink-700" />
                <h3 className="font-bold text-gray-900 mt-5">
                  Appointments
                </h3>
                <p className="text-sm text-gray-500 mt-2">
                  View requests, confirm visits and keep appointment details organised.
                </p>
              </div>

              <div className="rounded-2xl bg-[#f3f4ff] p-5 sm:p-6">
                <HeartPulse size={34} className="text-indigo-700" />
                <h3 className="font-bold text-gray-900 mt-5">
                  Progress Notes
                </h3>
                <p className="text-sm text-gray-500 mt-2">
                  Keep notes and record summaries connected to authorised patients.
                </p>
              </div>

              <div className="rounded-2xl bg-[#fff8eb] p-5 sm:p-6">
                <Activity size={34} className="text-amber-700" />
                <h3 className="font-bold text-gray-900 mt-5">
                  Patient Care
                </h3>
                <p className="text-sm text-gray-500 mt-2">
                  Review connection requests and manage your professional patient list.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="px-4 py-10 sm:px-6 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#174c38] px-5 py-10 text-center sm:px-8 sm:py-16 lg:p-20">

          <h2 className="mx-auto max-w-3xl text-[1.8rem] font-bold leading-tight text-white sm:text-3xl lg:text-5xl">
            Your Pregnancy Journey Deserves the Best Care
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-green-100 sm:mt-6 sm:text-base sm:leading-7">
            Take the next step towards a more organised maternal
            healthcare experience.
          </p>

          <a
            href="/mother/register"
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-white px-6 py-3.5 font-bold text-green-900 transition hover:bg-green-50 sm:mt-9 sm:w-auto sm:rounded-full sm:px-8 sm:py-4"
          >
            Create Your Account
            <ArrowRight size={19} />
          </a>

        </div>
      </section>

      <Footer />
    </main>
  );
}

export default LandingPage;