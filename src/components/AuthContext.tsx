import React, { createContext, useContext, useEffect, useState } from "react";
import { User, signInWithPopup, signOut as fbSignOut } from "firebase/auth";
import { auth, googleAuthProvider } from "../lib/firebase.ts";
import { fetchWithAuth } from "../lib/api.ts";

interface UserProfile {
  id: number;
  uid: string;
  name: string;
  email: string;
  calmPoints: number;
  streak: number;
  photoUrl: string;
}

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const data = await fetchWithAuth("/api/profile");
      setProfile(data);
    } catch (e) {
      console.error("Failed to load profile", e);
    }
  };

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          // Register/login user in backend
          await fetchWithAuth("/api/auth/login", { method: "POST" });
          await fetchProfile();
        } catch (e) {
          console.error("Backend login failed", e);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signIn = async () => {
    try {
      await signInWithPopup(auth, googleAuthProvider);
    } catch (error) {
      console.error("Sign in failed:", error);
    }
  };

  const signOut = async () => {
    try {
      await fbSignOut(auth);
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signIn, signOut, refreshProfile: fetchProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
