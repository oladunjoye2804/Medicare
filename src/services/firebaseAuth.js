import {
  createUserWithEmailAndPassword,
  getIdTokenResult,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { auth, db, firebaseConfigured } from "../firebase";

function requireFirebase() {
  if (!firebaseConfigured || !auth || !db) {
    throw new Error(
      "Firebase is not configured. Add your Firebase values to .env.local and restart the app."
    );
  }
}

export function getFirebaseErrorMessage(error) {
  const messages = {
    "auth/email-already-in-use": "An account with this email already exists.",
    "auth/invalid-credential": "Email or password is incorrect.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/weak-password": "Choose a stronger password with at least 6 characters.",
    "auth/too-many-requests": "Too many attempts. Please wait and try again.",
    "auth/network-request-failed": "Network error. Check your connection and try again.",
    "permission-denied": "Firebase Firestore rules are blocking this action. Check the rules in firestore.rules.",
  };

  return messages[error?.code] || error?.message || "Something went wrong. Please try again.";
}

export async function createAccount({ email, password, profile }) {
  requireFirebase();
  const credential = await createUserWithEmailAndPassword(
    auth,
    email.trim().toLowerCase(),
    password
  );

  try {
    if (profile.fullName) {
      await updateProfile(credential.user, { displayName: profile.fullName });
    }

    const savedProfile = {
      ...profile,
      email: credential.user.email,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, "users", credential.user.uid), savedProfile);
    return { user: credential.user, profile: savedProfile };
  } catch (error) {
    await signOut(auth);
    throw error;
  }
}

export async function signInForRole(email, password, expectedRole) {
  requireFirebase();
  const credential = await signInWithEmailAndPassword(
    auth,
    email.trim().toLowerCase(),
    password
  );
  try {
    const profileSnapshot = await getDoc(doc(db, "users", credential.user.uid));
    const profile = profileSnapshot.exists() ? profileSnapshot.data() : null;
    if (profile?.role !== expectedRole) {
      throw new Error(`This account is not registered as a ${expectedRole} account.`);
    }
    return { user: credential.user, profile };
  } catch (error) {
    await signOut(auth);
    throw error;
  }
}

export async function signInAsAdmin(email, password) {
  requireFirebase();
  const credential = await signInWithEmailAndPassword(
    auth,
    email.trim().toLowerCase(),
    password
  );
  const token = await getIdTokenResult(credential.user, true);

  if (token.claims.admin !== true) {
    await signOut(auth);
    throw new Error("This account does not have administrator access.");
  }

  return credential.user;
}

export async function sendPasswordReset(email) {
  requireFirebase();
  await sendPasswordResetEmail(auth, email.trim().toLowerCase());
}

export async function signOutAccount() {
  requireFirebase();
  await signOut(auth);
}
