
import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import {
  createAccount,
  getFirebaseErrorMessage,
  sendPasswordReset,
  signInForRole,
  signOutAccount,
} from "../services/firebaseAuth";

import {
  doctorMockPatients,
  doctorMockRequests,
  doctorMockAppointments,
  doctorMockMedicalRecords,
  doctorMockNotifications,
} from "../pages/data/DoctorMockData";

/* eslint-disable react-refresh/only-export-components */

const DoctorContext = createContext(null);

const DOCTORS_KEY = "pregnantCareDoctors";
const PATIENTS_KEY = "pregnantCarePatients";
const REQUESTS_KEY = "pregnantCareRequests";
const APPOINTMENTS_KEY = "pregnantCareAppointments";
const MEDICAL_RECORDS_KEY = "pregnantCareMedicalRecords";
const NOTIFICATIONS_KEY = "pregnantCareDoctorNotifications";

const DEMO_DOCTOR = {
  id: "DOC-DEMO",
  fullName: "Sarah Johnson",
  email: "doctor@pregnantcare.com",
  phone: "08012345678",
  specialty: "Obstetrician",
  verificationStatus: "approved",
  clinicName: "Pregnant Care Clinic",
  qualification: "MBBS, FMCOG",
  verificationData: {
    registrationNumber: "MD-DEMO-001",
    institution: "University Teaching Hospital",
    qualification: "MBBS, FMCOG",
    yearsExperience: "10",
    professionalBio: "Demonstration obstetrician profile.",
    submittedAt: "2026-11-20T09:00:00.000Z",
  },
  createdAt: "2026-11-20T09:00:00.000Z",
};

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

export function DoctorProvider({ children }) {
  const { user, profile, refreshProfile } = useAuth();
  const [doctorOverride, setDoctorOverride] = useState(null);
  const doctor =
    user && profile?.role === "doctor"
      ? doctorOverride?.id === user.uid
        ? doctorOverride
        : { ...profile, id: user.uid, email: user.email }
      : null;

  const [patients, setPatients] = useState(() =>
    readStorage(PATIENTS_KEY, doctorMockPatients)
  );

  const [requests, setRequests] = useState(() =>
    readStorage(REQUESTS_KEY, doctorMockRequests)
  );

  const [appointments, setAppointments] = useState(() =>
    readStorage(APPOINTMENTS_KEY, doctorMockAppointments)
  );

  const [medicalRecords, setMedicalRecords] = useState(() =>
    readStorage(MEDICAL_RECORDS_KEY, doctorMockMedicalRecords)
  );

  const [notifications, setNotifications] = useState(() =>
    readStorage(NOTIFICATIONS_KEY, doctorMockNotifications)
  );

  useEffect(() => {
    localStorage.setItem(PATIENTS_KEY, JSON.stringify(patients));
  }, [patients]);

  useEffect(() => {
    localStorage.setItem(REQUESTS_KEY, JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem(
      APPOINTMENTS_KEY,
      JSON.stringify(appointments)
    );
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem(
      MEDICAL_RECORDS_KEY,
      JSON.stringify(medicalRecords)
    );
  }, [medicalRecords]);

  useEffect(() => {
    localStorage.setItem(
      NOTIFICATIONS_KEY,
      JSON.stringify(notifications)
    );
  }, [notifications]);

  useEffect(() => {
    const refreshSharedData = () => {
      setRequests(readStorage(REQUESTS_KEY, doctorMockRequests));
      setAppointments(readStorage(APPOINTMENTS_KEY, doctorMockAppointments));
      setPatients(readStorage(PATIENTS_KEY, doctorMockPatients));
    };
    window.addEventListener("pregnantCareDataUpdated", refreshSharedData);
    return () =>
      window.removeEventListener("pregnantCareDataUpdated", refreshSharedData);
  }, []);

  const getDoctors = () => {
    const stored = readStorage(DOCTORS_KEY, []);
    if (!Array.isArray(stored)) {
      saveDoctors([DEMO_DOCTOR]);
      return [DEMO_DOCTOR];
    }

    const safeStored = stored.map((item) => {
      const safeItem = { ...item };
      delete safeItem.password;
      return safeItem;
    });
    if (safeStored.some((item) => item.email?.toLowerCase() === DEMO_DOCTOR.email)) {
      if (safeStored.length !== stored.length || stored.some((item) => "password" in item)) {
        saveDoctors(safeStored);
      }
      return safeStored;
    }

    const withDemoAccount = [...safeStored, DEMO_DOCTOR];
    saveDoctors(withDemoAccount);
    return withDemoAccount;
  };

  const saveDoctors = (doctors) => {
    localStorage.setItem(DOCTORS_KEY, JSON.stringify(doctors));
  };

  // DOCTOR AUTHENTICATION

  const signup = async (formData) => {
    try {
      const { user: account } = await createAccount({
        email: formData.email,
        password: formData.password,
        profile: {
          role: "doctor",
          fullName: formData.fullName.trim(),
          phone: formData.phone.trim(),
          specialty: formData.specialty,
          verificationStatus: "not_submitted",
          verificationData: null,
        },
      });
      await refreshProfile(account.uid);
      const newDoctor = {
        id: account.uid,
        fullName: formData.fullName.trim(),
        email: account.email,
        phone: formData.phone.trim(),
        specialty: formData.specialty,
        verificationStatus: "not_submitted",
        verificationData: null,
        createdAt: new Date().toISOString(),
      };
      saveDoctors([
        ...getDoctors().filter((item) => item.email !== newDoctor.email),
        newDoctor,
      ]);
      setDoctorOverride(newDoctor);
      return { success: true, message: "Account created successfully." };
    } catch (error) {
      return { success: false, message: getFirebaseErrorMessage(error) };
    }
  };

  const login = async (email, password) => {
    try {
      const { user: account, profile: doctorProfile } = await signInForRole(
        email,
        password,
        "doctor"
      );
      const signedInDoctor = {
        ...doctorProfile,
        id: account.uid,
        email: account.email,
      };
      setDoctorOverride(signedInDoctor);
      return { success: true, doctor: signedInDoctor, message: "Login successful." };
    } catch (error) {
      return { success: false, message: getFirebaseErrorMessage(error) };
    }
  };

  const logout = async () => {
    await signOutAccount();
    setDoctorOverride(null);
  };

  const resetPassword = async (email) => {
    try {
      await sendPasswordReset(email);
      return {
        success: true,
        message: "Password reset instructions have been sent to your email.",
      };
    } catch (error) {
      return { success: false, message: getFirebaseErrorMessage(error) };
    }
  };

  // DOCTOR VERIFICATION

  const submitVerification = (verificationData) => {
    if (!doctor) {
      return {
        success: false,
        message: "Please log in before submitting verification.",
      };
    }

    const doctors = getDoctors();

    const doctorIndex = doctors.findIndex(
      (item) => item.id === doctor.id
    );

    if (doctorIndex === -1) {
      return {
        success: false,
        message: "Doctor account could not be found.",
      };
    }

    const updatedDoctor = {
      ...doctors[doctorIndex],
      verificationStatus: "pending",
      verificationData: {
        ...verificationData,
        submittedAt: new Date().toISOString(),
      },
    };

    doctors[doctorIndex] = updatedDoctor;
    saveDoctors(doctors);

    const safeDoctor = { ...updatedDoctor };
    delete safeDoctor.password;
    setDoctorOverride(safeDoctor);
    addDoctorNotification({
      title: "Verification submitted",
      message: "Your professional verification application is awaiting review.",
      type: "verification",
      link: "/doctor/verification-status",
    });
    try {
      const adminNotifications = JSON.parse(localStorage.getItem("adminNotifications") || "[]");
      localStorage.setItem("adminNotifications", JSON.stringify([
        {
          id: `A-${crypto.randomUUID()}`,
          title: "New verification submission",
          message: `${updatedDoctor.fullName} submitted a verification application.`,
          date: new Date().toISOString(),
          read: false,
        },
        ...adminNotifications,
      ].slice(0, 50)));
    } catch {
      // localStorage notification data will be rebuilt when available
    }

    return {
      success: true,
      message: "Verification application submitted successfully.",
    };
  };

  const refreshDoctor = () => {
    if (!doctor) return;

    const updated = getDoctors().find(
      (item) => item.id === doctor.id
    );

    if (updated) {
      const safeDoctor = { ...updated };
      delete safeDoctor.password;
      setDoctorOverride(safeDoctor);
    }
  };


  // MEDICAL RECORD MANAGEMENT

const getMedicalRecordById = (recordId) =>
  medicalRecords.find((record) => record.id === recordId) || null;

const addMedicalRecord = (recordData) => {
  const patient = patients.find(
    (item) => item.id === recordData.patientId
  );

  if (!patient) {
    return {
      success: false,
      message: "Please select a valid connected patient.",
    };
  }

  if (
    !recordData.title?.trim() ||
    !recordData.date ||
    !recordData.summary?.trim()
  ) {
    return {
      success: false,
      message: "Please complete all required fields.",
    };
  }

  const newRecord = {
    id: `REC-${crypto.randomUUID()}`,
    patientId: patient.id,
    patientName: patient.fullName,
    title: recordData.title.trim(),
    recordType: recordData.recordType,
    date: recordData.date,
    summary: recordData.summary.trim(),
    createdAt: new Date().toISOString(),
  };

  setMedicalRecords((previous) => [newRecord, ...previous]);

  return {
    success: true,
    message: "Medical record added successfully.",
    record: newRecord,
  };
};

const updateMedicalRecord = (recordId, recordData) => {
  const patient = patients.find(
    (item) => item.id === recordData.patientId
  );

  if (!patient) {
    return {
      success: false,
      message: "Please select a valid connected patient.",
    };
  }

  if (
    !recordData.title?.trim() ||
    !recordData.date ||
    !recordData.summary?.trim()
  ) {
    return {
      success: false,
      message: "Please complete all required fields.",
    };
  }

  const exists = medicalRecords.some(
    (record) => record.id === recordId
  );

  if (!exists) {
    return {
      success: false,
      message: "Medical record not found.",
    };
  }

  setMedicalRecords((previous) =>
    previous.map((record) =>
      record.id === recordId
        ? {
            ...record,
            patientId: patient.id,
            patientName: patient.fullName,
            title: recordData.title.trim(),
            recordType: recordData.recordType,
            date: recordData.date,
            summary: recordData.summary.trim(),
            updatedAt: new Date().toISOString(),
          }
        : record
    )
  );

  return {
    success: true,
    message: "Medical record updated successfully.",
  };
};


  // PATIENT MANAGEMENT

  const getPatientById = (patientId) =>
    patients.find((patient) => patient.id === patientId) || null;

  const acceptPatientRequest = (requestId) => {
    const request = requests.find(
      (item) => item.id === requestId
    );

    if (!request || request.status !== "pending") {
      return {
        success: false,
        message: "This request is no longer available.",
      };
    }

    setRequests((previous) =>
      previous.map((item) =>
        item.id === requestId
          ? { ...item, status: "accepted" }
          : item
      )
    );

    setPatients((previous) => {
      const alreadyConnected = previous.some(
        (patient) => patient.id === request.patientId
      );

      if (alreadyConnected) return previous;

      return [
        ...previous,
        {
          id: request.patientId,
          fullName: request.patientName,
          email: request.patientEmail,
          phone: "Not provided",
          age: null,
          pregnancyWeek: null,
          expectedDelivery: null,
          bloodGroup: "Not provided",
          status: "Connected",
          lastAppointment: null,
          nextAppointment: null,
          notes: "No patient information has been shared.",
        },
      ];
    });

    addDoctorNotification({
      title: "Patient request accepted",
      message: `${request.patientName} is now in your connected patients.`,
      type: "patient",
      link: "/doctor/patients",
    });

    return {
      success: true,
      message: "Patient connection accepted.",
    };
  };

  const declinePatientRequest = (requestId) => {
    const requestExists = requests.some(
      (item) =>
        item.id === requestId && item.status === "pending"
    );

    if (!requestExists) {
      return {
        success: false,
        message: "This request is no longer available.",
      };
    }

    setRequests((previous) =>
      previous.map((item) =>
        item.id === requestId
          ? { ...item, status: "declined" }
          : item
      )
    );

    return {
      success: true,
      message: "Patient request declined.",
    };
  };

  // APPOINTMENT MANAGEMENT

  const getAppointmentById = (appointmentId) =>
    appointments.find(
      (appointment) => appointment.id === appointmentId
    ) || null;

  const updateAppointmentStatus = (appointmentId, status) => {
    const allowedStatuses = [
      "confirmed",
      "declined",
      "completed",
      "cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return {
        success: false,
        message: "Invalid appointment status.",
      };
    }

    const appointment = appointments.find(
      (item) => item.id === appointmentId
    );

    if (!appointment) {
      return {
        success: false,
        message: "Appointment not found.",
      };
    }

    if (
      appointment.status !== "pending" &&
      status !== "completed" &&
      status !== "cancelled"
    ) {
      return {
        success: false,
        message: "This appointment can no longer be updated.",
      };
    }

    setAppointments((previous) =>
      previous.map((item) =>
        item.id === appointmentId
          ? {
              ...item,
              status,
              updatedAt: new Date().toISOString(),
            }
          : item
      )
    );

    return {
      success: true,
      message: `Appointment ${status} successfully.`,
    };
  };

  const rescheduleAppointment = (appointmentId, date, time) => {
    if (!date || !time) {
      return {
        success: false,
        message: "Please select a date and time.",
      };
    }

    const appointment = appointments.find(
      (item) => item.id === appointmentId
    );

    if (!appointment) {
      return {
        success: false,
        message: "Appointment not found.",
      };
    }

    if (
      ["declined", "cancelled", "completed"].includes(
        appointment.status
      )
    ) {
      return {
        success: false,
        message: "This appointment cannot be rescheduled.",
      };
    }

    const selectedDate = new Date(`${date}T${time}:00`);

    if (
      Number.isNaN(selectedDate.getTime()) ||
      selectedDate <= new Date()
    ) {
      return {
        success: false,
        message: "Choose a future date and time.",
      };
    }

    setAppointments((previous) =>
      previous.map((item) =>
        item.id === appointmentId
          ? {
              ...item,
              date,
              time,
              status: "confirmed",
              updatedAt: new Date().toISOString(),
            }
          : item
      )
    );

    return {
      success: true,
      message: "Appointment rescheduled successfully.",
    };
  };

  const updateProfile = (profileData) => {
    if (!doctor) {
      return { success: false, message: "Please log in first." };
    }

    const updatedDoctor = {
      ...doctor,
      fullName: profileData.fullName?.trim() || doctor.fullName,
      email: profileData.email?.trim().toLowerCase() || doctor.email,
      phone: profileData.phone?.trim() || doctor.phone,
      specialty: profileData.specialty?.trim() || doctor.specialty,
      qualification: profileData.qualification?.trim() || doctor.qualification,
      clinicName: profileData.clinicName?.trim() || doctor.clinicName,
    };

    const doctors = getDoctors().map((item) =>
      item.id === doctor.id
        ? { ...item, ...updatedDoctor }
        : item
    );
    saveDoctors(doctors);
    setDoctorOverride(updatedDoctor);
    addDoctorNotification({
      title: "Profile updated",
      message: "Your professional profile information was saved.",
      type: "profile",
      link: "/doctor/profile",
    });
    return { success: true, message: "Profile updated successfully." };
  };

  const addDoctorNotification = ({ title, message, type = "system", link = "" }) => {
    setNotifications((previous) => [
      {
        id: `NOT-${crypto.randomUUID()}`,
        title,
        message,
        type,
        date: new Date().toISOString(),
        isRead: false,
        link,
      },
      ...previous,
    ].slice(0, 50));
  };

  const markNotificationRead = (notificationId) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === notificationId ? { ...item, isRead: true } : item
      )
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, isRead: true }))
    );
  };

  const deleteNotification = (notificationId) => {
    setNotifications((previous) =>
      previous.filter((item) => item.id !== notificationId)
    );
  };

  const decideDoctorVerification = (doctorId, decision, reason = "") => {
    const doctors = getDoctors();
    const exists = doctors.some((item) => item.id === doctorId);
    if (!exists) {
      return { success: false, message: "Doctor account not found." };
    }

    const status = decision === "approve" ? "approved" : "rejected";
    const nextDoctors = doctors.map((item) =>
      item.id === doctorId
        ? {
            ...item,
            verificationStatus: status,
            rejectionReason: status === "rejected" ? reason : "",
            reviewedAt: new Date().toISOString(),
          }
        : item
    );
    saveDoctors(nextDoctors);

    if (doctor?.id === doctorId) {
      const updated = nextDoctors.find((item) => item.id === doctorId);
      const safeDoctor = { ...updated };
      delete safeDoctor.password;
      setDoctorOverride(safeDoctor);
    }

    addDoctorNotification({
      title: status === "approved" ? "Verification approved" : "Verification rejected",
      message:
        status === "approved"
          ? "Your professional verification was approved."
          : `Your verification was rejected. ${reason || "Review the verification requirements."}`,
      type: "verification",
      link: "/doctor/verification-status",
    });

    try {
      const adminNotifications = JSON.parse(localStorage.getItem("adminNotifications") || "[]");
      localStorage.setItem("adminNotifications", JSON.stringify([
        {
          id: `A-${crypto.randomUUID()}`,
          title: status === "approved" ? "Doctor verification approved" : "Doctor verification rejected",
          message: `${nextDoctors.find((item) => item.id === doctorId)?.fullName || "A doctor"} verification was ${status}.`,
          date: new Date().toISOString(),
          read: false,
        },
        ...adminNotifications,
      ].slice(0, 50)));
    } catch {
      // Keep the verification decision even if notification storage is unavailable.
    }

    return {
      success: true,
      message: status === "approved"
        ? "Doctor verification approved."
        : "Doctor verification rejected.",
    };
  };

  const value = {
    doctor,
    patients,
    requests,
    appointments,
    medicalRecords,
    notifications,

    signup,
    login,
    logout,
    resetPassword,

    submitVerification,
    refreshDoctor,

    getPatientById,
    acceptPatientRequest,
    declinePatientRequest,

    getAppointmentById,
    updateAppointmentStatus,
    rescheduleAppointment,

    getMedicalRecordById,
    addMedicalRecord,
    updateMedicalRecord,
    updateProfile,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    addDoctorNotification,
    decideDoctorVerification,
    getDoctors,
  };

  return (
    <DoctorContext.Provider value={value}>
      {children}
    </DoctorContext.Provider>
  );
}

export function useDoctor() {
  const context = useContext(DoctorContext);

  if (!context) {
    throw new Error("useDoctor must be used inside DoctorProvider");
  }

  return context;
}
