import { createContext, useContext, useEffect, useState } from "react";
import { getCurrentUser, login as apiLogin, logout as apiLogout, seedIfEmpty } from "../api/mockApi";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  seedIfEmpty();
  const [user, setUser] = useState(getCurrentUser());

  function login(email, password) {
    const u = apiLogin(email, password);
    setUser(u);
    return u;
  }
  function logout() { apiLogout(); setUser(null); }

  // keep in sync on tab refresh
  useEffect(() => {
    const onFocus = () => setUser(getCurrentUser());
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);

  return (
    <AuthCtx.Provider value={{ user, login, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
