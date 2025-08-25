// src/context/AuthContext.tsx
import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/api';

type User = { id: string; email?: string } | null;

type AuthContextType = {
  isAuthenticated: boolean;
  user: User;
  setUser: (u: User) => void;
  setAuthenticated: (v: boolean) => void;
};

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  user: null,
  setUser: () => {},
  setAuthenticated: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User>(null);

  useEffect(() => {
    // Check/refresh access cookie silently on app start
    (async () => {
      try {
        const res = await api.get('/auth/token');
        // Expect backend to return { userId?: string } or similar
        if ((res.data as any)?.userId) {
          setIsAuthenticated(true);
          setUser({ id: (res.data as any).userId });
        } else {
          setIsAuthenticated(true);
        }
      } catch {
        setIsAuthenticated(false);
        setUser(null);
      }
    })();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        setUser,
        setAuthenticated: setIsAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
