import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { AppwriteUser } from '@/utils/appwrite';
import {
  getCurrentUser,
  signInWithEmail,
  signOutUser,
  signUpWithEmail,
} from '@/utils/appwrite';

interface AuthContextValue {
  user: AppwriteUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name?: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AppwriteUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    setLoading(true);
    const currentUser = await getCurrentUser();
    setUser(currentUser);
    setLoading(false);
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    const currentUser = await signInWithEmail(email, password);
    setUser(currentUser);
    setLoading(false);
  };

  const signUp = async (email: string, password: string, name?: string) => {
    setLoading(true);
    const currentUser = await signUpWithEmail(email, password, name);
    setUser(currentUser);
    setLoading(false);
  };

  const signOut = async () => {
    setLoading(true);
    await signOutUser();
    setUser(null);
    setLoading(false);
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      signIn,
      signUp,
      signOut,
    }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }

  return context;
};
