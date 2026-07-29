import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("accessToken"));
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  function saveLogin(loginData, email) {
    const data = loginData?.response?.data ?? loginData?.data ?? loginData;
    const accessToken = data?.accessToken || data?.token;
    if (!accessToken) throw new Error("Token was not returned from the API");

    const nextUser = data?.user || { email };
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("user", JSON.stringify(nextUser));
    setToken(accessToken);
    setUser(nextUser);
  }

  function logout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  }

  const value = useMemo(() => ({
    token,
    user,
    isLoggedIn: Boolean(token),
    saveLogin,
    logout,
  }), [token, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
