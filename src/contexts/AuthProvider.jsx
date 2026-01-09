"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  createUserWithEmailAndPassword,
  updateProfile,
  onIdTokenChanged,
} from "firebase/auth";
import { auth } from "@/lib/firebase/firebase";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Get admin emails from environment variable
  const getAdminEmails = () => {
    const adminEmailsStr = process.env.NEXT_PUBLIC_ADMIN_EMAILS || "";
    return adminEmailsStr
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean);
  };

  // Check if user is admin
  const isAdmin = (email) => {
    if (!email) return false;
    const adminEmails = getAdminEmails();
    return adminEmails.includes(email.toLowerCase());
  };

  // Get master emails from environment variable
  const getMasterEmails = () => {
    const masterEmailsStr = process.env.NEXT_PUBLIC_MASTER_EMAILS || "";
    return masterEmailsStr
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean);
  };

  // Check if user is master
  const isMaster = (email) => {
    if (!email) return false;
    const masterEmails = getMasterEmails();
    return masterEmails.includes(email.toLowerCase());
  };

  useEffect(() => {
    const unsubscribe = onIdTokenChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setLoading(false);
        return;
      }

      let userWithRole = null;
      (async () => {
        try {
          let adminFromClaim = false;
          let masterFromClaim = false;

          try {
            const idTokenResult =
              await auth.currentUser?.getIdTokenResult(true);
            // console.log("[Auth Peovider] tokenResult", idTokenResult)
            adminFromClaim = !!(
              idTokenResult &&
              idTokenResult.claims &&
              idTokenResult.claims.role === "admin"
            );
            masterFromClaim = !!(
              idTokenResult &&
              idTokenResult.claims &&
              idTokenResult.claims.role === "master"
            );

            // console.log("[Auth Peovider] adminFromClaim", adminFromClaim)
          } catch (e) {
            // ignore token errors
          }

          const adminFromEnv = isAdmin(firebaseUser.email);
          const masterFromEnv = isMaster(firebaseUser.email);
          const finalIsAdmin = adminFromClaim || adminFromEnv;
          const finalIsMaster = masterFromClaim || masterFromEnv;
          userWithRole = {
            ...firebaseUser,
            role: finalIsMaster ? "master" : finalIsAdmin ? "admin" : "dink",
            displayName:
              firebaseUser.displayName ||
              firebaseUser.email?.split("@")[0] ||
              "User",
          };
          setUser(userWithRole);
        } catch (err) {
          // fallback: set user without role
          userWithRole = {
            ...firebaseUser,
            role: isMaster(firebaseUser.email)
              ? "master"
              : isAdmin(firebaseUser.email)
                ? "admin"
                : "user",
            displayName:
              firebaseUser.displayName ||
              firebaseUser.email?.split("@")[0] ||
              "User",
          };
          setUser(userWithRole);
        } finally {
          // console.log("Finally the user set to be :", userWithRole);
          setLoading(false);
        }
      })();
    });
    return () => unsubscribe();
  }, []);

  /**
   * Create a new user account
   * - Sends email verification
   * - Optionally sets display name
   * - Does NOT assign roles
   */
  async function signUp(email, password, options) {
    // 1️⃣ Create Firebase user
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = credential.user;

    // 2️⃣ Optional profile update

    await updateProfile(user, {
      displayName: options.displayName ?? user.email?.split("@")[0] ?? "User",
    });

    // 3️⃣ Send verification email
    if (!user.emailVerified) {
      await sendEmailVerification(user);
    }

    // 4️⃣ Normalize return value (same shape as login)
    return {
      user: {
        uid: user.uid,
        email: user.email,
        emailVerified: user.emailVerified,
        displayName: user.displayName,
        role: null, // ❗ role comes later via claims
      },
    };
  }
  // login
  async function login(email, password) {
    // 1️⃣ Authenticate
    const credential = await signInWithEmailAndPassword(auth, email, password);

    const user = credential.user;

    // 2️⃣ Force refresh token to get latest custom claims
    const tokenResult = await user.getIdTokenResult(true);

    // 3️⃣ Extract role from claims
    const role =
      tokenResult.claims?.role === "admin" ||
      tokenResult.claims?.role === "master"
        ? tokenResult.claims.role
        : null;

    // 4️⃣ Normalize return object
    return {
      user: {
        uid: user.uid,
        email: user.email,
        emailVerified: user.emailVerified,
        displayName: user.displayName,
        role,
      },
    };
  }
  // Reset password
  async function resetPassword(email) {
    return sendPasswordResetEmail(auth, email);
  }
  // Send verification email
  async function sendVerificationEmail() {
    if (auth.currentUser) return sendEmailVerification(auth.currentUser);
    throw new Error("No authenticated user");
  }
  // force refresh of token and user
  const refreshUser = async () => {
    if (!auth.currentUser) {
      throw new Error("No authenticated user. Login first.");
    }

    // 1️⃣ Force new token with fresh claims
    const tokenResult = await auth.currentUser.getIdTokenResult(true);

    // 2️⃣ Reload profile (emailVerified, etc.)
    await auth.currentUser.reload();

    // 3️⃣ Recompute role
    const roleFromClaim =
      tokenResult.claims?.role === "master"
        ? "master"
        : tokenResult.claims?.role === "admin"
          ? "admin"
          : "user";

    // 4️⃣ Update React state explicitly
    setUser({
      ...auth.currentUser,
      role: roleFromClaim,
      displayName:
        auth.currentUser.displayName ||
        auth.currentUser.email?.split("@")[0] ||
        "User",
    });
  };

  async function logout() {
    await signOut(auth);
    setUser(null);
    return;
  }
  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signUp,
        login,
        logout,
        resetPassword,
        sendEmailVerification: sendVerificationEmail,
        refreshUser,
        isAdmin: user?.role === "admin" ?? false,
        isMaster: user?.role === "master" ?? false,
        getToken: async () => {
          if (!user) return null;
          const token = await auth.currentUser.getIdToken(true);
          return token;
        },
      }}
    >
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
