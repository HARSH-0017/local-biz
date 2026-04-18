'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { loginAdmin, readCurrentAdmin } from '@/lib/api';
import type { AdminUser, LoginCredentials } from '@/types';

const ADMIN_TOKEN_STORAGE_KEY = 'smart-local-biz-admin-token';

interface AdminAuthContextValue {
  token: string | null;
  user: AdminUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<AdminUser>;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue>({
  token: null,
  user: null,
  loading: true,
  isAuthenticated: false,
  login: async () => {
    throw new Error('Admin auth provider is missing');
  },
  logout: () => {},
});

function readStoredToken(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }

  return window.localStorage.getItem(ADMIN_TOKEN_STORAGE_KEY);
}

function storeToken(token: string) {
  window.localStorage.setItem(ADMIN_TOKEN_STORAGE_KEY, token);
}

function clearToken() {
  window.localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
}

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = readStoredToken();

    if (!storedToken) {
      setLoading(false);
      return;
    }

    let active = true;

    setToken(storedToken);

    readCurrentAdmin(storedToken)
      .then((currentUser) => {
        if (active) {
          setUser(currentUser);
        }
      })
      .catch(() => {
        clearToken();
        if (active) {
          setToken(null);
          setUser(null);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const login = async (credentials: LoginCredentials) => {
    setLoading(true);
    try {
      const session = await loginAdmin(credentials);
      storeToken(session.access_token);
      setToken(session.access_token);

      const currentUser = await readCurrentAdmin(session.access_token);
      setUser(currentUser);
      return currentUser;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    clearToken();
    setToken(null);
    setUser(null);
  };

  return (
    <AdminAuthContext.Provider
      value={{
        token,
        user,
        loading,
        isAuthenticated: Boolean(token && user),
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  return useContext(AdminAuthContext);
}
