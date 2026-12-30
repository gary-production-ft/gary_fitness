import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiUrl } from '../config/api';

const ALLOWED_ADMIN_ROLES = new Set([
  'owner',
  'superadmin',
  'admin',
  'manager',
  'receptionist',
  'trainer',
  'coach',
  'staff',
]);

export function isAuthorizedAdmin(user: AdminUser | null | undefined): user is AdminUser {
  if (!user || typeof user.role !== 'string') return false;
  return ALLOWED_ADMIN_ROLES.has(user.role.trim().toLowerCase());
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthContextType {
  admin: AdminUser | null;
  token: string | null;
  isLoading: boolean;
  login: (token: string, admin: AdminUser) => boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('gary_admin_token'));
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const storedToken = localStorage.getItem('gary_admin_token');
      if (!storedToken) {
        setIsLoading(false);
        return;
      }

      try {
        const res = await fetch(apiUrl('/api/auth/me'), {
          headers: {
            Authorization: `Bearer ${storedToken}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          if (isAuthorizedAdmin(data.admin)) {
            setAdmin(data.admin);
          } else {
            localStorage.removeItem('gary_admin_token');
            setToken(null);
            setAdmin(null);
          }
        } else {
          localStorage.removeItem('gary_admin_token');
          setToken(null);
          setAdmin(null);
        }
      } catch {
        // Network failure: keep token only if offline; admin remains null so protected routes verify before rendering
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = (newToken: string, user: AdminUser): boolean => {
    if (!isAuthorizedAdmin(user)) {
      localStorage.removeItem('gary_admin_token');
      setToken(null);
      setAdmin(null);
      return false;
    }
    localStorage.setItem('gary_admin_token', newToken);
    setToken(newToken);
    setAdmin(user);
    return true;
  };

  const logout = async () => {
    try {
      await fetch(apiUrl('/api/auth/logout'), { method: 'POST' });
    } catch {
      // Ignore network errors on logout
    }
    localStorage.removeItem('gary_admin_token');
    setToken(null);
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, token, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
