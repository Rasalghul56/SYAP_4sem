import React, { createContext, useContext, useReducer, useEffect} from "react";
import type { ReactNode } from "react";

// Типы для Auth
interface AuthState {
  user: { email: string } | null;
  isAuthenticated: boolean;
}

type AuthAction =
  | { type: "LOGIN"; email: string }
  | { type: "LOGOUT" };

interface AuthContextType extends AuthState {
  login: (email: string) => void;
  logout: () => void;
}

// Начальное состояние
const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
};

// Редьюсер для Auth
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case "LOGIN":
      return {
        user: { email: action.email },
        isAuthenticated: true,
      };
    case "LOGOUT":
      return {
        user: null,
        isAuthenticated: false,
      };
    default:
      return state;
  }
};

// Создаём контекст
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Провайдер
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Загрузка данных из localStorage при монтировании
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const user = JSON.parse(savedUser);
      dispatch({ type: "LOGIN", email: user.email });
    }
  }, []);

  const login = (email: string) => {
    localStorage.setItem("user", JSON.stringify({ email }));
    dispatch({ type: "LOGIN", email });
  };

  const logout = () => {
    localStorage.removeItem("user");
    dispatch({ type: "LOGOUT" });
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