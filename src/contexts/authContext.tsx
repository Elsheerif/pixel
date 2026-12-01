"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { apiServices } from "@/services/api";

interface AuthUser {
  id?: string;
  name?: string;
  email?: string;
}

interface StoredAuth {
  accessToken: string;
  user: AuthUser;
}

interface AuthContextValue extends StoredAuth {
  isLoaded: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
}

const STORAGE_KEY = "pixel-auth";

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<StoredAuth>({
    accessToken: "",
    user: {},
  });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedAuth = sessionStorage.getItem(STORAGE_KEY);
      if (storedAuth) {
        const parsedAuth = JSON.parse(storedAuth) as StoredAuth;
        if (parsedAuth.accessToken) setAuth(parsedAuth);
      }
    } catch {
      sessionStorage.removeItem(STORAGE_KEY);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const response = await apiServices.signIn(email, password);
    if (response?.message !== "success" || !response.token) {
      throw new Error("Invalid email or password");
    }

    const nextAuth: StoredAuth = {
      accessToken: response.token,
      user: {
        id: response.user?._id,
        name: response.user?.name,
        email: response.user?.email,
      },
    };

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(nextAuth));
    setAuth(nextAuth);
  }, []);

  const signOut = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEY);
    setAuth({ accessToken: "", user: {} });
  }, []);

  return (
    <AuthContext.Provider value={{ ...auth, isLoaded, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
