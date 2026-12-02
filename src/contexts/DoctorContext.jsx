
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
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  writeBatch,
} from "firebase/firestore";
import { db } from "../firebase";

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
      ? {
          ...(doctorOverride?.id === user.uid ? doctorOverride : {}),
          ...profile,
          id: user.uid,
          email: user.email,
        }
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

  const [localNotifications, setLocalNotifications] = useState(() =>
    readStorage(NOTIFICATIONS_KEY, doctorMockNotifications)
  );
  const [remoteNotificationState, setRemoteNotificationState] = useState({
    uid: null,
    items: [],
  });
  const notifications =
    profile?.role === "doctor"
      ? remoteNotificationState.uid === user?.uid
        ? remoteNotificationState.items
        : []
      : localNotifications;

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
      JSON.stringify(localNotifications)
    );
  }, [localNotifications]);

  useEffect(() => {
    if (!db || !user?.uid || profile?.role !== "doctor") return undefined;

    const notificationsQuery = query(
      collection(db, "users", user.uid, "notifications"),
      orderBy("createdAt", "desc")
    );
    return onSnapshot(
      notificationsQuery,
      (snapshot) => {
        setRemoteNotificationState({
          uid: user.uid,
          items: snapshot.docs.map((notification) => ({
            ...notification.data(),
            id: notification.id,
          })),
        });
      },
      (error) => {
        console.error("Could not load doctor notifications from Firestore.", error);
      }
    );
  }, [user?.uid, profile?.role]);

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

  const submitVerification = async (verificationData) => {
    if (!doctor || !user?.uid || profile?.role !== "doctor" || !db) {
      return {
        success: false,
        message: "Please log in before submitting verification.",
      };
    }

    const submittedVerification = {
        ...verificationData,
        submittedAt: new Date().toISOString(),
    };

    try {
      await updateDoc(doc(db, "users", user.uid), {
        verificationStatus: "pending",
        verificationData: submittedVerification,
        updatedAt: serverTimestamp(),
      });
      await refreshProfile(user.uid);
      await addDoctorNotification({
        title: "Verification submitted",
        message: "Your professional verification application is awaiting review.",
        type: "verification",
        link: "/doctor/verification-status",
      });
      return {
        success: true,
        message: "Verification application submitted successfully.",
      };
    } catch (error) {
      return { success: false, message: getFirebaseErrorMessage(error) };
    }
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
    const notification = {
      title,
      message,
      type,
      date: new Date().toISOString(),
      isRead: false,
      link,
    };

    if (db && user?.uid && profile?.role === "doctor") {
      addDoc(collection(db, "users", user.uid, "notifications"), {
        ...notification,
        createdAt: serverTimestamp(),
      }).catch((error) => {
        console.error("Could not save the doctor notification.", error);
      });
      return;
    }

    setLocalNotifications((previous) => [
      { ...notification, id: `NOT-${crypto.randomUUID()}` },
      ...previous,
    ].slice(0, 50));
  };

  const markNotificationRead = (notificationId) => {
    if (db && user?.uid && profile?.role === "doctor") {
      return updateDoc(
        doc(db, "users", user.uid, "notifications", notificationId),
        { isRead: true }
      );
    }
    setLocalNotifications((previous) =>
      previous.map((item) =>
        item.id === notificationId ? { ...item, isRead: true } : item
      )
    );
  };

  const markAllNotificationsRead = () => {
    if (db && user?.uid && profile?.role === "doctor") {
      if (notifications.length === 0) return Promise.resolve();
      const batch = writeBatch(db);
      notifications.forEach((item) => {
        batch.update(
          doc(db, "users", user.uid, "notifications", item.id),
          { isRead: true }
        );
      });
      return batch.commit();
    }
    setLocalNotifications((previous) =>
      previous.map((item) => ({ ...item, isRead: true }))
    );
  };

  const deleteNotification = (notificationId) => {
    if (db && user?.uid && profile?.role === "doctor") {
      return deleteDoc(
        doc(db, "users", user.uid, "notifications", notificationId)
      );
    }
    setLocalNotifications((previous) =>
      previous.filter((item) => item.id !== notificationId)
    );
  };

  const decideDoctorVerification = async (doctorId, decision, reason = "") => {
    if (!db || profile?.role !== "admin") {
      return { success: false, message: "Administrator access is required." };
    }

    const status = decision === "approve" ? "approved" : "rejected";
    try {
      const doctorRef = doc(db, "users", doctorId);
      const doctorSnapshot = await getDoc(doctorRef);
      if (!doctorSnapshot.exists() || doctorSnapshot.data().role !== "doctor") {
        return { success: false, message: "Doctor account not found." };
      }
      if (doctorSnapshot.data().verificationStatus !== "pending") {
        return {
          success: false,
          message: "This verification is no longer waiting for review.",
        };
      }

      const doctorName = doctorSnapshot.data().fullName || "Your";
      const notificationRef = doc(
        collection(db, "users", doctorId, "notifications")
      );
      const batch = writeBatch(db);
      batch.update(doctorRef, {
        verificationStatus: status,
        rejectionReason: status === "rejected" ? reason.trim() : "",
        reviewedAt: new Date().toISOString(),
        updatedAt: serverTimestamp(),
      });
      batch.set(notificationRef, {
        title: status === "approved" ? "Verification approved" : "Verification rejected",
        message:
          status === "approved"
            ? "Your professional verification was approved."
            : `${doctorName}, your verification was rejected. ${reason.trim()}`,
        type: "verification",
        link: "/doctor/verification-status",
        date: new Date().toISOString(),
        isRead: false,
        createdAt: serverTimestamp(),
      });
      await batch.commit();

      return {
        success: true,
        message: status === "approved"
          ? "Doctor verification approved."
          : "Doctor verification rejected.",
      };
    } catch (error) {
      return { success: false, message: getFirebaseErrorMessage(error) };
    }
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
