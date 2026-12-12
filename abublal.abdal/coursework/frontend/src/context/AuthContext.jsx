import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // جلب بيانات المستخدم من التخزين المحلي عند بدء التشغيل
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('gadgetHubUser')) || null; } catch { return null; }
  });
  const [token, setToken] = useState(() => localStorage.getItem('gadgetHubToken') || '');

  // دالة تسجيل الدخول: تحفظ البيانات في المتصفح وتحدث الحالة
  const login = (nextUser, nextToken) => {
    localStorage.setItem('gadgetHubUser', JSON.stringify(nextUser));
    localStorage.setItem('gadgetHubToken', nextToken);
    setUser(nextUser);
    setToken(nextToken);
  };

  // دالة تسجيل الخروج: تمسح البيانات من المتصفح
  const logout = () => {
    localStorage.removeItem('gadgetHubUser');
    localStorage.removeItem('gadgetHubToken');
    setUser(null);
    setToken('');
  };

  return <AuthContext.Provider value={{ user, token, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() { return useContext(AuthContext); }