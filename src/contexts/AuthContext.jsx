/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { getIdTokenResult, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, onSnapshot } from "firebase/firestore";
import { auth, db, firebaseConfigured } from "../firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(firebaseConfigured);
  const [authError, setAuthError] = useState("");
  const profileRequestNumber = useRef(0);

  const refreshProfile = useCallback(async (uid = user?.uid) => {
    if (!db || !uid) {
      setProfile(null);
      return null;
    }

    const request = ++profileRequestNumber.current;
    try {
      const snapshot = await getDoc(doc(db, "users", uid));
      const nextProfile = snapshot.exists() ? snapshot.data() : null;
      if (request === profileRequestNumber.current) {
        setProfile(nextProfile);
        setLoading(false);
        setAuthError("");
      }
      return nextProfile;
    } finally {
      if (request === profileRequestNumber.current) setLoading(false);
    }
  }, [user?.uid]);

  useEffect(() => {
    const storedAccounts = [
      ["motherAccount", false],
      ["pregnantCareDoctors", true],
    ];

    storedAccounts.forEach(([key, isList]) => {
      const saved = localStorage.getItem(key);
      if (!saved) return;

      try {
        const accounts = JSON.parse(saved);
        const list = isList ? accounts : [accounts];
        if (!Array.isArray(list)) return;
        let changed = false;
        list.forEach((account) => {
          if (
            account &&
            typeof account === "object" &&
            Object.prototype.hasOwnProperty.call(account, "password")
          ) {
            delete account.password;
            changed = true;
          }
        });
        if (changed) {
          localStorage.setItem(key, JSON.stringify(isList ? list : list[0]));
        }
      } catch (error) {
        console.error(`Could not remove legacy passwords from ${key}.`, error);
      }
    });
  }, []);

  useEffect(() => {
    if (!firebaseConfigured || !auth || !db) {
      return undefined;
    }

    let active = true;
    let requestNumber = 0;
    let unsubscribeProfile;
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      const currentRequest = ++requestNumber;
      const currentProfileRequest = ++profileRequestNumber.current;
      unsubscribeProfile?.();
      unsubscribeProfile = undefined;
      setUser(nextUser);
      setProfile(null);
      setAuthError("");

      if (!nextUser) {
        setProfile(null);
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const token = await getIdTokenResult(nextUser);
        if (
          !active ||
          currentRequest !== requestNumber ||
          currentProfileRequest !== profileRequestNumber.current
        ) return;
        setIsAdmin(token.claims.admin === true);
        unsubscribeProfile = onSnapshot(
          doc(db, "users", nextUser.uid),
          (profileSnapshot) => {
            if (
              !active ||
              currentRequest !== requestNumber ||
              currentProfileRequest !== profileRequestNumber.current
            ) return;
            const nextProfile = profileSnapshot.exists()
              ? profileSnapshot.data()
              : null;
            setProfile(nextProfile);
            setIsAdmin(
              token.claims.admin === true || nextProfile?.role === "admin"
            );
            setLoading(false);
          },
          (error) => {
            if (
              !active ||
              currentRequest !== requestNumber ||
              currentProfileRequest !== profileRequestNumber.current
            ) return;
            console.error("Could not listen to the signed-in user's Firebase profile.", error);
            setAuthError("Could not load your account details. Check your connection and Firestore rules.");
            setProfile(null);
            setIsAdmin(false);
            setLoading(false);
          }
        );
      } catch (error) {
        if (
          !active ||
          currentRequest !== requestNumber ||
          currentProfileRequest !== profileRequestNumber.current
        ) return;
        console.error("Could not load the signed-in user's Firebase profile.", error);
        setAuthError("Could not load your account details. Check your connection and Firestore rules.");
        setProfile(null);
        setIsAdmin(false);
        setLoading(false);
      }
    });

    return () => {
      active = false;
      unsubscribeProfile?.();
      unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, profile, isAdmin, loading, authError, refreshProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }
  return context;
}
