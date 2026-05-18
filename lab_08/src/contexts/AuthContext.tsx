import React, { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

// Типы для Auth
export interface AuthUser {
  email: string;
}

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
}

export interface AuthContextType extends AuthState {
  login: (email: string) => void;
  logout: () => void;
}

export const getStoredUser = (): AuthUser | null => {
  const savedUser = localStorage.getItem("user");
  if (!savedUser) return null;

  try {
    const parsedUser = JSON.parse(savedUser) as Partial<AuthUser>;
    return typeof parsedUser.email === "string" ? { email: parsedUser.email } : null;
  } catch {
    localStorage.removeItem("user");
    return null;
  }
};

const createAuthState = (user: AuthUser | null): AuthState => {
  return {
    user,
    isAuthenticated: Boolean(user),
  };
};

// Создаём контекст
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Провайдер
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>(() => createAuthState(getStoredUser()));

  const login = (email: string) => {
    const user = { email };
    localStorage.setItem("user", JSON.stringify(user));
    setState(createAuthState(user));
  };

  const logout = () => {
    localStorage.removeItem("user");
    setState(createAuthState(null));
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Хук для использования AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};