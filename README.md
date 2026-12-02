# Pregnant Care

Pregnant Care is a responsive maternal healthcare frontend built with React and Vite. Mother and Doctor accounts use Firebase Authentication, with basic role/profile details stored in Firestore. Most portal data is still local demo data.

## Technologies

- React 19
- Vite
- React Router
- Firebase Authentication and Firestore
- Tailwind CSS v4
- Lucide React
- react-hot-toast
- Recharts

## Installation

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Before running the app, create a Firebase project and Web app, enable **Authentication → Email/Password**, create a Firestore database, and fill in the `VITE_FIREBASE_*` values in `.env.local` from Firebase project settings. Paste the contents of `firestore.rules` into **Firestore Database → Rules** and publish them. `.env.local` is ignored by Git.

For personal testing, the Admin portal accepts a Firebase user whose Firestore `users/{uid}` profile has `role: "admin"`. Create or assign that role manually in the Firebase Console; the published rules prevent users from assigning it to themselves. This client-side demo authorization is not a production replacement for Firebase Admin custom claims and backend-enforced permissions.

Production build:

```bash
npm run build
npm run preview
```

## Authentication

Mother and Doctor accounts are created and authenticated with Firebase Auth. Their role and basic profile are written to `users/{uid}` in Firestore. Password reset uses Firebase email links. The former localStorage demo credentials are no longer used for login.

Doctor verification submissions, Admin approval/rejection decisions, and the resulting Doctor notifications are also stored in Firestore and sync between accounts.

## Available Features

### Mother Portal

- Registration and login
- Firebase password reset email
- Pregnancy tracker and journal
- Appointment requests
- Doctor discovery and local connection requests
- Medical record viewing
- Profile editing and picture upload
- Notification centre and account settings

### Doctor Portal

- Registration, login and verification submission
- Verification status and approved-dashboard access
- Patient and patient-request management
- Appointment management
- Medical record creation, editing and viewing
- Notification centre with unread count
- Editable professional profile
- Notification and password settings

### Admin Portal

- Protected admin login
- Platform dashboard statistics
- Doctor search and verification approval/rejection
- Mother account overview
- Appointment and patient-request views
- Platform notifications
- Administrator profile and settings

## Demo Data Limitations

Aside from authentication, user profiles, and Doctor verification/notification data, most portal records are still demonstration data stored in browser localStorage. They are not shared across users or devices and should not contain real patient information. Portal actions update keys such as:

- `pregnantCareDoctors`
- `pregnantCarePatients`
- `pregnantCareRequests`
- `pregnantCareAppointments`
- `pregnantCareMedicalRecords`
- `pregnantCareDoctorNotifications`
- Mother, pregnancy, appointment and notification keys

Refreshing the browser preserves these demo records. Clearing browser storage resets the application.

## Folder Structure

```text
src/
  contexts/       Shared doctor and local data state
  layouts/        Mother, Doctor, Auth and Admin layouts
  pages/
    mother/       Mother portal pages
    doctor/       Doctor portal pages
    admin/        Admin portal pages
    data/         Doctor and platform mock data
  services/       Notification helpers
  App.jsx         Application routes
  main.jsx        React and provider entry point
```

Firebase Authentication secures sign-in, but a production healthcare application still needs a backend/Firestore migration for:

- Secure authentication and password hashing
- Server-side authorization and role enforcement
- Persistent multi-user shared databases
- Medical document storage and access controls
- Real booking and notification services
- Audit logs and production privacy/security controls
