import { createContext, useContext, useState, useEffect } from "react";

const AUTH_STORAGE_KEY = "alishop_user";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) setUser(JSON.parse(stored));
    } catch (_) {}
  }, []);

  useEffect(() => {
    try {
      if (user) localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      else localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch (_) {}
  }, [user]);

  const login = (email, password) => {
    // Mock: accept any email/password and create a user
    const u = { id: "1", email, name: email.split("@")[0] };
    setUser(u);
    return u;
  };

  const register = (name, email, password) => {
    const u = { id: String(Date.now()), email, name: name || email.split("@")[0] };
    setUser(u);
    return u;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
