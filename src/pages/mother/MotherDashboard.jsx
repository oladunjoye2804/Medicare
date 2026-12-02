
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  FileText,
  Heart,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  ChevronRight,
  ChevronDown,
  Clock,
  Plus,
  Activity,
  Baby,
  Stethoscope,
  ArrowUpRight,
  MoreHorizontal,
  MessageCircle,
  CalendarCheck,
  ClipboardList,
  Sparkles,
  UserRound,
  ShieldCheck,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import toast from "react-hot-toast";
import { signOutAccount } from "../../services/firebaseAuth";
import {
  readNotifications,
  saveNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  deleteNotification,
} from "../../services/notifications";

const pregnancyData = [
  { week: "W1", progress: 8 },
  { week: "W2", progress: 15 },
  { week: "W3", progress: 13 },
  { week: "W4", progress: 23 },
  { week: "W5", progress: 30 },
  { week: "W6", progress: 27 },
  { week: "W7", progress: 39 },
  { week: "W8", progress: 45 },
  { week: "W9", progress: 43 },
  { week: "W10", progress: 55 },
  { week: "W11", progress: 62 },
  { week: "W12", progress: 72 },
];

const appointments = [
  {
    id: 1,
    doctor: "Dr. Sarah Johnson",
    specialty: "Obstetrician",
    date: "Nov 29, 2026",
    time: "10:30 AM",
    type: "Antenatal Checkup",
    status: "Confirmed",
    initials: "SJ",
  },
  {
    id: 2,
    doctor: "Dr. Michael Adams",
    specialty: "Ultrasound Specialist",
    date: "Dec 04, 2026",
    time: "02:00 PM",
    type: "Ultrasound Scan",
    status: "Pending",
    initials: "MA",
  },
];

const records = [
  {
    title: "Antenatal Consultation",
    category: "Medical Report",
    date: "November 18, 2026",
    icon: ClipboardList,
  },
  {
    title: "Blood Pressure Test",
    category: "Test Result",
    date: "November 12, 2026",
    icon: Activity,
  },
  {
    title: "Ultrasound Report",
    category: "Scan Report",
    date: "November 05, 2026",
    icon: FileText,
  },
];

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Appointments", icon: CalendarDays },
  { label: "My Doctors", icon: Users },
  { label: "Medical Records", icon: FileText },
  { label: "Pregnancy Tracker", icon: Heart },
];

function readProfile() {
  try {
    return JSON.parse(localStorage.getItem("motherProfile") || "{}");
  } catch {
    return {};
  }
}

function MotherDashboard() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState("Overview");
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState(readNotifications);

  useEffect(() => {
    const refresh = () => setNotifications(readNotifications());
    window.addEventListener("mother-notifications-updated", refresh);
    return () =>
      window.removeEventListener("mother-notifications-updated", refresh);
  }, []);

  const motherName =
    localStorage.getItem("motherName") || "Sarah";
  const motherProfile = readProfile();
  const profilePicture =
    motherProfile.profilePicture || localStorage.getItem("motherProfilePicture") || "";

  const handleNavigation = (page) => {
    setActivePage(page);
    setSidebarOpen(false);

    const sectionIds = {
      Overview: "/mother/dashboard",
      Appointments: "/mother/appointments",
      "My Doctors": "/mother/doctors",
      "Medical Records": "/mother/records",
      "Pregnancy Tracker": "/mother/tracker",
      Profile: "/mother/profile",
      Settings: "/mother/settings",
    };

    navigate(sectionIds[page] || "/mother/dashboard");
  };

  const handleLogout = async () => {
    try {
      await signOutAccount();
    } catch (error) {
      toast.error(error.message);
      return;
    }
    localStorage.removeItem("motherName");
    localStorage.removeItem("motherEmail");
    localStorage.removeItem("motherSession");

    toast.success("Logged out successfully.");

    navigate("/mother/login");
  };

  return (
    <div className="min-h-screen bg-[#F7F9F6] text-[#263B32]">

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[#E8EEE8] bg-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* LOGO */}
        <div className="flex h-[85px] items-center justify-between border-b border-[#EEF2EE] px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#174C3A] text-white">
              <Heart size={23} fill="currentColor" />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight text-[#174C3A]">
                Pregnant Care
              </h1>
              <p className="text-[10px] font-medium tracking-[2px] text-gray-400">
                MATERNAL HEALTH
              </p>
            </div>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        {/* NAVIGATION */}
        <div className="flex-1 overflow-y-auto px-5 py-8">
          <p className="mb-4 px-3 text-[11px] font-bold uppercase tracking-[1.5px] text-gray-400">
            Main Menu
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = activePage === item.label;

              return (
                <button
                  key={item.label}
                  onClick={() => handleNavigation(item.label)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all ${
                    active
                      ? "bg-[#174C3A] text-white shadow-lg shadow-[#174C3A]/15"
                      : "text-gray-500 hover:bg-[#F1F6F2] hover:text-[#174C3A]"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}

                  {active && (
                    <ChevronRight size={17} className="ml-auto" />
                  )}
                </button>
              );
            })}
          </nav>

          <p className="mb-4 mt-10 px-3 text-[11px] font-bold uppercase tracking-[1.5px] text-gray-400">
            Preferences
          </p>

          <nav className="space-y-2">
            <button
              onClick={() => handleNavigation("Settings")}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-gray-500 transition hover:bg-[#F1F6F2]"
            >
              <Settings size={19} />
              Settings
            </button>

            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-red-500 transition hover:bg-red-50"
            >
              <LogOut size={19} />
              Log Out
            </button>
          </nav>
        </div>

        {/* SIDEBAR FOOTER */}
        <div className="m-5 rounded-2xl bg-[#F1F6F2] p-4">
          <div className="mb-3 flex items-center gap-2 text-[#174C3A]">
            <Heart size={17} />
            <span className="text-xs font-bold">
              We're here for you
            </span>
          </div>

          <p className="text-xs leading-5 text-gray-500">
            Your pregnancy journey matters. Keep track of your care
            and stay connected.
          </p>

          <button
            onClick={() => window.location.href = "mailto:support@pregnantcare.com"}
            className="mt-3 text-xs font-bold text-[#174C3A] hover:underline"
          >
            Get Support →
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-h-screen lg:ml-[270px]">

        {/* TOP NAVBAR */}
        <header className="sticky top-0 z-30 flex h-[85px] items-center justify-between border-b border-[#E8EEE8] bg-white/95 px-4 backdrop-blur-md sm:px-7 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl p-2 text-[#174C3A] hover:bg-gray-100 lg:hidden"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="text-sm font-bold text-[#263B32] sm:text-base">
                Mother Dashboard
              </h2>
              <p className="hidden text-xs text-gray-400 sm:block">
                Your personal maternal healthcare space
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-5">

            <div className="relative hidden md:block">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key !== "Enter") return;
                  const query = searchQuery.toLowerCase();
                  if (query.includes("appointment")) navigate("/mother/appointments");
                  else if (query.includes("doctor")) navigate("/mother/doctors");
                  else if (query.includes("record")) navigate("/mother/records");
                  else if (query.includes("pregnan") || query.includes("tracker")) navigate("/mother/tracker");
                  else navigate("/mother/profile");
                }}
                placeholder="Search..."
                className="w-48 rounded-xl border border-gray-200 bg-[#F8FAF8] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#174C3A] lg:w-60"
              />
            </div>

            <div className="relative">
              <button
                onClick={() => setNotificationsOpen((open) => !open)}
                className="relative rounded-xl border border-gray-100 p-2.5 text-gray-500 hover:bg-gray-50"
              >
                <Bell size={20} />
                {notifications.some((item) => !item.read) && (
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
                )}
              </button>

              {notificationsOpen && (
              <div className="absolute right-0 top-14 z-[60] w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[#E8EEE8] bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4">
                  <h3 className="text-sm font-bold text-[#263B32]">Notifications</h3>
                  {notifications.some((item) => !item.read) && (
                    <button
                      onClick={() => {
                        const next = markAllNotificationsRead();
                        saveNotifications(next);
                        setNotifications(next);
                      }}
                      className="text-xs font-bold text-[#174C3A]"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-[420px] overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="px-5 py-10 text-center">
                      <Bell size={28} className="mx-auto text-gray-300" />
                      <p className="mt-3 text-sm font-bold text-gray-700">You’re all caught up</p>
                      <p className="mt-1 text-xs text-gray-400">New account activity will appear here.</p>
                    </div>
                  ) : notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`group border-b border-gray-100 px-4 py-4 ${item.read ? "bg-white" : "bg-[#F4F8F4]"}`}
                    >
                      <button
                        onClick={() => {
                          const next = markNotificationRead(item.id);
                          saveNotifications(next);
                          setNotifications(next);
                          if (item.link) navigate(item.link);
                          setNotificationsOpen(false);
                        }}
                        className="block w-full text-left"
                      >
                        <p className="text-xs font-bold text-[#263B32]">{item.title}</p>
                        <p className="mt-1 text-xs leading-5 text-gray-500">{item.message}</p>
                        <p className="mt-2 text-[10px] text-gray-400">
                          {new Date(item.createdAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}
                        </p>
                      </button>
                      <button
                        onClick={() => {
                          const next = deleteNotification(item.id);
                          saveNotifications(next);
                          setNotifications(next);
                        }}
                        className="mt-2 text-[10px] font-bold text-red-500"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-gray-50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DDECE2] text-sm font-bold text-[#174C3A]">
                  {profilePicture ? (
                    <img src={profilePicture} alt="" className="h-full w-full rounded-full object-cover" />
                  ) : (
                    motherName.charAt(0).toUpperCase()
                  )}
                </div>

                <div className="hidden text-left sm:block">
                  <p className="text-sm font-bold text-[#263B32]">
                    {motherName}
                  </p>
                  <p className="text-[11px] text-gray-400">
                    Expecting Mother
                  </p>
                </div>

                <ChevronDown size={15} className="hidden text-gray-400 sm:block" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-14 z-50 w-48 rounded-xl border border-gray-100 bg-white p-2 shadow-xl">
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      navigate("/mother/profile");
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-3 text-sm text-gray-600 hover:bg-gray-50"
                  >
                    <UserRound size={17} />
                    My Profile
                  </button>

                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-3 text-sm text-red-500 hover:bg-red-50"
                  >
                    <LogOut size={17} />
                    Log Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* DASHBOARD BODY */}
        <div className="mx-auto max-w-[1600px] space-y-7 px-4 py-7 sm:px-7 lg:px-10 lg:py-9">

          {/* WELCOME SECTION */}
          <section id="dashboard-overview" className="flex scroll-mt-28 flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <Sparkles size={18} className="text-[#B28B4B]" />
                <span className="text-xs font-semibold uppercase tracking-widest text-[#8A9D8F]">
                  Your pregnancy journey
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-[#174C3A] sm:text-3xl">
                Welcome back, {motherName}!
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
                Every step of your journey matters. Here's an overview
                of your maternal healthcare today.
              </p>
            </div>

            <button
              onClick={() => handleNavigation("Appointments")}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#174C3A] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#174C3A]/15 transition hover:-translate-y-0.5 hover:bg-[#103B2D]"
            >
              <CalendarDays size={18} />
              Book Appointment
            </button>
          </section>

          {/* PREGNANCY HERO CARD */}
          <section className="relative overflow-hidden rounded-[25px] bg-[#174C3A] p-6 text-white shadow-xl shadow-[#174C3A]/10 sm:p-9">
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />
            <div className="absolute -bottom-28 right-40 h-72 w-72 rounded-full border-[35px] border-white/[0.04]" />

            <div className="relative grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-[#D7E8D9]">
                  <Baby size={16} />
                  Your pregnancy overview
                </div>

                <h2 className="text-2xl font-bold leading-tight sm:text-3xl">
                  You're on a beautiful journey!
                </h2>

                <p className="mt-3 max-w-lg text-sm leading-6 text-white/65">
                  Follow your pregnancy progress and stay organised
                  with your appointments and healthcare records.
                </p>

                <div className="mt-8 grid max-w-md grid-cols-2 gap-5">
                  <div>
                    <p className="text-xs text-white/55">
                      Pregnancy stage
                    </p>
                    <p className="mt-1 text-xl font-bold">
                      First Trimester
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-white/55">
                      Estimated due date
                    </p>
                    <p className="mt-1 text-xl font-bold">
                      Not set
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="flex h-52 w-52 flex-col items-center justify-center rounded-full border-[12px] border-white/15 bg-white/[0.08] text-center shadow-2xl">
                  <Heart
                    size={25}
                    className="mb-2 text-[#E4C48E]"
                  />
                  <p className="text-4xl font-bold">--</p>
                  <p className="mt-1 text-sm font-medium text-white/75">
                    Weeks pregnant
                  </p>
                  <p className="mt-2 text-[10px] uppercase tracking-widest text-white/45">
                    Pregnancy details needed
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* STATS */}
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

            <StatCard
              icon={CalendarCheck}
              label="Appointments"
              value="02"
              detail="Upcoming appointments"
              color="green"
            />

            <StatCard
              icon={Stethoscope}
              label="Connected Doctors"
              value="01"
              detail="Healthcare professional"
              color="blue"
            />

            <StatCard
              icon={FileText}
              label="Medical Records"
              value="03"
              detail="Demo records"
              color="gold"
            />

            <StatCard
              icon={Heart}
              label="Pregnancy Progress"
              value="--"
              detail="Complete your pregnancy profile"
              color="pink"
            />

          </section>

          {/* MIDDLE SECTION */}
          <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">

            {/* PREGNANCY TRACKER */}
            <div id="dashboard-tracker" className="scroll-mt-28 rounded-2xl border border-[#E8EEE8] bg-white p-5 shadow-sm sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-[#263B32]">
                    Pregnancy Activity
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">
                    Sample activity chart for demonstration
                  </p>
                </div>

                <button
                  onClick={() => navigate("/mother/tracker")}
                  className="flex items-center gap-1 text-xs font-bold text-[#174C3A]"
                >
                  View Details
                  <ArrowUpRight size={15} />
                </button>
              </div>

              <div className="mt-7 h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={pregnancyData}>
                    <defs>
                      <linearGradient
                        id="progressGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#2B7857"
                          stopOpacity={0.2}
                        />
                        <stop
                          offset="100%"
                          stopColor="#2B7857"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="4 4"
                      vertical={false}
                      stroke="#EDF1ED"
                    />

                    <XAxis
                      dataKey="week"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9AA69C", fontSize: 11 }}
                    />

                    <YAxis hide />

                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #E8EEE8",
                        fontSize: "12px",
                      }}
                    />

                    <Area
                      type="monotone"
                      dataKey="progress"
                      stroke="#2B7857"
                      strokeWidth={3}
                      fill="url(#progressGradient)"
                      activeDot={{ r: 5 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                <span className="h-2 w-2 rounded-full bg-[#2B7857]" />
                Illustrative sample data, not clinical measurements
              </div>
            </div>

            {/* DOCTOR CARD */}
            <div id="dashboard-doctor" className="scroll-mt-28 rounded-2xl border border-[#E8EEE8] bg-white p-5 shadow-sm sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#263B32]">
                    Your Doctor
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">
                    Your connected healthcare professional
                  </p>
                </div>

                <button
                  onClick={() => handleNavigation("My Doctors")}
                  className="text-xs font-bold text-[#174C3A]"
                >
                  View all
                </button>
              </div>

              <div className="mt-7 rounded-2xl bg-[#F3F7F3] p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#DCEBE0] text-[#174C3A]">
                    <Stethoscope size={30} />
                  </div>

                  <div>
                    <h4 className="font-bold text-[#263B32]">
                      Dr. Sarah Johnson
                    </h4>
                    <p className="mt-1 text-xs text-gray-500">
                      Obstetrician & Gynecologist
                    </p>

                    <div className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-[#36845D]">
                      <ShieldCheck size={13} />
                      Demo verified profile
                    </div>
                  </div>
                </div>

                <div className="my-5 border-t border-[#DDE8DE]" />

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">
                      Consultation
                    </span>
                    <span className="font-semibold text-[#263B32]">
                      Antenatal care
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">
                      Availability
                    </span>
                    <span className="font-semibold text-[#36845D]">
                      Demo information
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => navigate("/mother/doctors")}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-[#174C3A] py-3 text-xs font-bold text-[#174C3A] transition hover:bg-[#174C3A] hover:text-white"
                >
                  View Doctor Profile
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </section>

          {/* APPOINTMENTS AND RECORDS */}
          <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">

            {/* APPOINTMENTS */}
            <div id="dashboard-appointments" className="scroll-mt-28 rounded-2xl border border-[#E8EEE8] bg-white p-5 shadow-sm sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#263B32]">
                    Upcoming Appointments
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">
                    Your scheduled healthcare visits
                  </p>
                </div>

                <button
                  onClick={() => handleNavigation("Appointments")}
                  className="text-xs font-bold text-[#174C3A] hover:underline"
                >
                  See all
                </button>
              </div>

              <div className="mt-6 space-y-4">
                {appointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="flex flex-col gap-4 rounded-2xl border border-[#EDF1ED] p-4 transition hover:border-[#B9D3C0] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E9F2EB] text-sm font-bold text-[#174C3A]">
                        {appointment.initials}
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-[#263B32]">
                          {appointment.doctor}
                        </h4>

                        <p className="mt-1 text-xs text-gray-400">
                          {appointment.specialty}
                        </p>

                        <p className="mt-2 text-xs font-semibold text-[#174C3A]">
                          {appointment.type}
                        </p>

                        <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-gray-400">
                          <span className="flex items-center gap-1">
                            <CalendarDays size={13} />
                            {appointment.date}
                          </span>

                          <span className="flex items-center gap-1">
                            <Clock size={13} />
                            {appointment.time}
                          </span>
                        </div>
                      </div>
                    </div>

                    <span
                      className={`w-fit rounded-full px-3 py-1.5 text-[10px] font-bold ${
                        appointment.status === "Confirmed"
                          ? "bg-[#E8F4EA] text-[#36845D]"
                          : "bg-[#FFF4E1] text-[#B28B4B]"
                      }`}
                    >
                      {appointment.status}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleNavigation("Appointments")}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F1F6F2] py-3.5 text-xs font-bold text-[#174C3A] transition hover:bg-[#E4EEE5]"
              >
                <Plus size={16} />
                Manage Appointments
              </button>
            </div>

            {/* MEDICAL RECORDS */}
            <div id="dashboard-records" className="scroll-mt-28 rounded-2xl border border-[#E8EEE8] bg-white p-5 shadow-sm sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#263B32]">
                    Recent Records
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">
                    Your medical documents
                  </p>
                </div>

                <button
                  onClick={() => handleNavigation("Medical Records")}
                  className="text-xs font-bold text-[#174C3A]"
                >
                  View all
                </button>
              </div>

              <div className="mt-6 space-y-5">
                {records.map((record) => {
                  const Icon = record.icon;

                  return (
                    <div
                      key={record.title}
                      className="flex items-center gap-3"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0F5F0] text-[#36845D]">
                        <Icon size={19} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h4 className="truncate text-xs font-bold text-[#263B32]">
                          {record.title}
                        </h4>

                        <p className="mt-1 text-[10px] text-gray-400">
                          {record.category} · {record.date}
                        </p>
                      </div>

                      <button
                        onClick={() => navigate("/mother/records")}
                        className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-[#174C3A]"
                      >
                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                  );
                })}
              </div>

              <button
                onClick={() => handleNavigation("Medical Records")}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl border border-[#E6ECE6] py-3.5 text-xs font-bold text-[#174C3A] transition hover:bg-[#F1F6F2]"
              >
                <FileText size={16} />
                Open Medical Records
              </button>
            </div>
          </section>

          {/* BOTTOM SUPPORT BANNER */}
          <section className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#E7EDE7] bg-[#F0F5EF] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#174C3A] shadow-sm">
                <MessageCircle size={23} />
              </div>

              <div>
                <h3 className="font-bold text-[#174C3A]">
                  Need help with your pregnancy journey?
                </h3>
                <p className="mt-1 max-w-lg text-xs leading-5 text-gray-500">
                  Stay connected with your healthcare team and get
                  the support you need.
                </p>
              </div>
            </div>

            <button
              onClick={() => window.location.href = "mailto:support@pregnantcare.com"}
              className="rounded-xl bg-[#174C3A] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#103B2D]"
            >
              Contact Support
            </button>
          </section>

          {/* FOOTER */}
          <footer className="flex flex-col justify-between gap-2 border-t border-[#E8EEE8] py-6 text-xs text-gray-400 sm:flex-row">
            <p>
              © 2026 Pregnant Care. All rights reserved.
            </p>
            <p>
              Made with care for every mother.
            </p>
          </footer>

        </div>
      </main>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, detail, color }) {
  const styles = {
    green: "bg-[#EAF3EC] text-[#36845D]",
    blue: "bg-[#EAF1F8] text-[#5784AF]",
    gold: "bg-[#F8F1E5] text-[#B28B4B]",
    pink: "bg-[#F8EBED] text-[#C27C89]",
  };

  return (
    <div className="rounded-2xl border border-[#E8EEE8] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${styles[color]}`}>
          <Icon size={21} />
        </div>

        <ArrowUpRight size={17} className="text-gray-300" />
      </div>

      <p className="mt-5 text-xs font-medium text-gray-400">
        {label}
      </p>

      <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#263B32]">
        {value}
      </h3>

      <p className="mt-1 text-[11px] text-gray-400">
        {detail}
      </p>
    </div>
  );
}

export default MotherDashboard;
