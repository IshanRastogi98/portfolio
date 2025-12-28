"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "@/firebase/firebase";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  function checkIsAdminClaim(user) {
    const ADMIN_EMAILS = process.env.NEXT_PUBLIC_ADMIN_EMAILS?.split(",") ?? [];

    const isAdmin = user && ADMIN_EMAILS.includes(user.email);
    // console.log("is adming = ", isAdmin);
    return isAdmin;
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser && !checkIsAdminClaim(firebaseUser)) {
        logout().then(() => router.replace("/"));
      }
      setUser(firebaseUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  async function login(email, password) {
    await signInWithEmailAndPassword(auth, email, password);
    return;
  }
  async function logout() {
    await signOut(auth);
    return;
  }
  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// CUSTOM HOOK (CLEAN ACCESS), just a CHOCHLE BAAJI
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
