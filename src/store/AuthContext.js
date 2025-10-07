import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as SecureStore from 'expo-secure-store';
import { AuthAPI } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const token = await SecureStore.getItemAsync('authToken');
        const userRaw = await SecureStore.getItemAsync('authUser');
        if (token && userRaw) {
          setUser(JSON.parse(userRaw));
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const signIn = async (email, password) => {
    const res = await AuthAPI.signIn(email, password);
    const data = res?.data || res || {};
    const token = data?.token;
    if (!token) throw new Error('ไม่พบ token จากเซิร์ฟเวอร์');
    await SecureStore.setItemAsync('authToken', token);
    await SecureStore.setItemAsync('authUser', JSON.stringify(data));
    setUser(data);
  };

  const signOut = async () => {
    await SecureStore.deleteItemAsync('authToken');
    await SecureStore.deleteItemAsync('authUser');
    setUser(null);
  };

  const value = useMemo(() => ({ user, loading, signIn, signOut }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

