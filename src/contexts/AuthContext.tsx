"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { authService, tokenStorage, User, AuthResponse } from '../lib/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  loginEmail: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const checkAuthStatus = async () => {
      const token = tokenStorage.get();
      if (token) {
        try {
          const verifiedUser = await authService.verifyToken(token);
          if (verifiedUser) {
            setUser(verifiedUser);
          } else {
            tokenStorage.remove();
          }
        } catch (error) {
          console.error('Token verification failed:', error);
          tokenStorage.remove();
        }
      }
      setLoading(false);
    };

    checkAuthStatus();
  }, []);

  const loginEmail = async (email: string, password: string): Promise<void> => {
    try {
      setLoading(true);
      const response: AuthResponse = await authService.loginWithEmail(email, password);
      setUser(response.user);
      tokenStorage.set(response.token);
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = (): void => {
    setUser(null);
    authService.logout();
    tokenStorage.remove();
  };

  const value: AuthContextType = {
    user,
    loading,
    loginEmail,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}