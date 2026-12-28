import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

export const STATIC_SITE = process.env.REACT_APP_STATIC_PORTFOLIO === "true";
export const PORTFOLIO_API = process.env.REACT_APP_PORTFOLIO_API === "true";
export const API = PORTFOLIO_API ? "/api" : `${process.env.REACT_APP_BACKEND_URL || ""}/api`;

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (STATIC_SITE || !window.location.pathname.startsWith("/admin")) {
      setUser(false);
      return;
    }
    let active = true;
    axios
      .get(`${API}/auth/me`, { withCredentials: true })
      .then(({ data }) => { if (active) setUser(data?.email && (!PORTFOLIO_API || data.role === "admin") ? data : false); })
      .catch(() => { if (active) setUser(false); });
    return () => { active = false; };
  }, []);

  return <AuthContext.Provider value={{ user, setUser }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

export function formatApiErrorDetail(detail) {
  if (detail == null) return "Something went wrong. Please try again.";
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail))
    return detail.map((e) => (e && typeof e.msg === "string" ? e.msg : JSON.stringify(e))).filter(Boolean).join(" ");
  if (detail && typeof detail.msg === "string") return detail.msg;
  return String(detail);
}
