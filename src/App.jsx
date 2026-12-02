
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import LandingPage from "./pages/LandingPage";
import ContactPage from "./pages/ContactPage";

// Mother pages
import MotherRegister from "./pages/mother/MotherRegister";
import MotherLogin from "./pages/mother/MotherLogin";
import ForgotPassword from "./pages/mother/ForgotPassword";
import MotherDashboard from "./pages/mother/MotherDashboard";

import {
  PregnancyTracker,
  MotherAppointments,
  MotherDoctors,
  MotherRecords,
  MotherProfile,
  MotherSettings,
} from "./pages/mother/MotherSection";

// Doctor authentication
import DoctorSignup from "./pages/doctor/auth/DoctorSignup";
import DoctorLogin from "./pages/doctor/auth/DoctorLogin";
import DoctorForgotPassword from "./pages/doctor/auth/DoctorForgotPassword";

// Doctor verification
import DoctorVerification from "./pages/doctor/verification/DoctorVerification";
import VerificationStatus from "./pages/doctor/verification/VerificationStatus";

// Doctor dashboard and layout
import { useDoctor } from "./contexts/DoctorContext";
import { useAuth } from "./contexts/AuthContext";
import DoctorLayout from "./layouts/DoctorLayout";
import DoctorDashboard from "./pages/doctor/dashboard/DoctorDashboard";

// Doctor patient management
import MyPatients from "./pages/doctor/patients/MyPatients";
import PatientDetails from "./pages/doctor/patients/PatientDetails";
import PatientRequests from "./pages/doctor/patients/PatientRequests";
import DoctorAppointments from "./pages/doctor/appointments/DoctorAppointments";
import AppointmentDetails from "./pages/doctor/appointments/AppointmentDetails";
import MedicalRecords from "./pages/doctor/records/MedicalRecords";
import MedicalRecordForm from "./pages/doctor/records/MedicalRecordForm";
import MedicalRecordDetails from "./pages/doctor/records/MedicalRecordDetails";
import DoctorNotifications from "./pages/doctor/notifications/DoctorNotifications";
import DoctorProfile from "./pages/doctor/profile/DoctorProfile";
import DoctorSettings from "./pages/doctor/DoctorSettings";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./layouts/AdminLayout";
import {
  AdminDashboard,
  AdminDoctors,
  AdminMothers,
  AdminAppointments,
  AdminRequests,
  AdminNotifications,
  AdminSettings,
} from "./pages/admin/AdminSection";

// Mother route protection
function MotherRoute({ children }) {
  const { user, profile, loading } = useAuth();

  if (loading) return <p className="p-8 text-center">Checking your account...</p>;
  return user && profile?.role === "mother"
    ? children
    : <Navigate to="/mother/login" replace />;
}

// Doctor route protection
function DoctorDashboardAccess() {
  const { doctor } = useDoctor();
  const { user, profile, loading } = useAuth();

  if (loading) return <p className="p-8 text-center">Checking your account...</p>;
  if (!user || profile?.role !== "doctor" || !doctor) {
    return <Navigate to="/doctor/login" replace />;
  }

  if (doctor.verificationStatus !== "approved") {
    return <Navigate to="/doctor/verification-status" replace />;
  }

  return <DoctorLayout />;
}

function AdminRoute({ children }) {
  const { user, isAdmin, loading } = useAuth();
  if (loading) return <p className="p-8 text-center">Checking your account...</p>;
  return user && isAdmin ? children : <Navigate to="/admin/login" replace />;
}

function App() {
  return (
    <>
      <Toaster position="top-right" />

      <Routes>
        {/* =========================
            PUBLIC WEBSITE
        ========================= */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* =========================
            MOTHER AUTHENTICATION
        ========================= */}
        <Route
          path="/mother/register"
          element={<MotherRegister />}
        />

        <Route
          path="/mother/login"
          element={<MotherLogin />}
        />

        <Route
          path="/mother/forgot-password"
          element={<ForgotPassword />}
        />

        {/* =========================
            MOTHER DASHBOARD
        ========================= */}
        <Route
          path="/mother/dashboard"
          element={
            <MotherRoute>
              <MotherDashboard />
            </MotherRoute>
          }
        />

        <Route
          path="/mother/tracker"
          element={
            <MotherRoute>
              <PregnancyTracker />
            </MotherRoute>
          }
        />

        <Route
          path="/mother/appointments"
          element={
            <MotherRoute>
              <MotherAppointments />
            </MotherRoute>
          }
        />

        <Route
          path="/mother/doctors"
          element={
            <MotherRoute>
              <MotherDoctors />
            </MotherRoute>
          }
        />

        <Route
          path="/mother/records"
          element={
            <MotherRoute>
              <MotherRecords />
            </MotherRoute>
          }
        />

        <Route
          path="/mother/profile"
          element={
            <MotherRoute>
              <MotherProfile />
            </MotherRoute>
          }
        />

        <Route
          path="/mother/settings"
          element={
            <MotherRoute>
              <MotherSettings />
            </MotherRoute>
          }
        />

        {/* =========================
            DOCTOR AUTHENTICATION
        ========================= */}
        <Route
          path="/doctor/signup"
          element={<DoctorSignup />}
        />

        <Route
          path="/doctor/login"
          element={<DoctorLogin />}
        />

        <Route
          path="/doctor/forgot-password"
          element={<DoctorForgotPassword />}
        />

        {/* =========================
            ADMIN PORTAL
        ========================= */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={<AdminRoute><AdminLayout /></AdminRoute>}
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="doctors" element={<AdminDoctors />} />
          <Route path="mothers" element={<AdminMothers />} />
          <Route path="appointments" element={<AdminAppointments />} />
          <Route path="requests" element={<AdminRequests />} />
          <Route path="notifications" element={<AdminNotifications />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* =========================
            DOCTOR VERIFICATION
        ========================= */}
        <Route
          path="/doctor/verification"
          element={<DoctorVerification />}
        />

        <Route
          path="/doctor/verification-status"
          element={<VerificationStatus />}
        />

        {/* =========================
            PROTECTED DOCTOR PORTAL
        ========================= */}
        <Route
          path="/doctor"
          element={<DoctorDashboardAccess />}
        >
          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          {/* Dashboard */}
          <Route
            path="dashboard"
            element={<DoctorDashboard />}
          />

          {/* Patient management */}
          <Route
            path="patients"
            element={<MyPatients />}
          />

          <Route
            path="patients/:id"
            element={<PatientDetails />}
          />

          <Route
            path="patient-requests"
            element={<PatientRequests />}
          />
          {/* Appointments */}
          <Route
            path="appointments"
            element={<DoctorAppointments />}
          />
          
          <Route
            path="appointments/:id"
            element={<AppointmentDetails />}
          />
          <Route path="records" element={<MedicalRecords />} />

<Route path="records/new" element={<MedicalRecordForm />} />

<Route path="records/:id" element={<MedicalRecordDetails />} />

<Route path="records/:id/edit" element={<MedicalRecordForm />} />
          <Route path="notifications" element={<DoctorNotifications />} />
          <Route path="profile" element={<DoctorProfile />} />
          <Route path="settings" element={<DoctorSettings />} />
        </Route>

        {/* =========================
            DEFAULT ROUTE
        ========================= */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </>
  );
}

export default App;
