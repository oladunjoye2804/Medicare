# Pregnant Care

Pregnant Care is a responsive maternal healthcare frontend built with React and Vite. It includes separate Mother, Doctor, and Admin portals connected with browser localStorage mock data.

## Technologies

- React 19
- Vite
- React Router
- Tailwind CSS v4
- Lucide React
- react-hot-toast
- Recharts

## Installation

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Demo Login Credentials

| Portal | Email | Password |
|---|---|---|
| Mother | demo@pregnantcare.com | Password123 |
| Doctor | doctor@pregnantcare.com | Password123 |
| Admin | admin@pregnantcare.com | Admin123 |

New mother, doctor, and local doctor profiles can also be created through their registration and signup screens.

## Available Features

### Mother Portal

- Registration and login
- Password reset demo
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

## Shared Demo Data

The application stores demo records in browser localStorage. Portal actions update keys such as:

- `pregnantCareDoctors`
- `pregnantCareDoctorSession`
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

## Before Firebase or Backend Integration

This project currently uses localStorage for authentication and data persistence. It is intentionally a frontend demonstration and not production authentication or clinical record storage.

Firebase or a backend will be required for:

- Secure authentication and password hashing
- Server-side authorization and role enforcement
- Persistent multi-user shared databases
- Medical document storage and access controls
- Real booking and notification services
- Audit logs and production privacy/security controls
