import { createContext, useContext, useState } from "react";
import { Navigate } from "react-router-dom";

const AdminAuthContext = createContext();

export const useAdminAuth = () => useContext(AdminAuthContext);

export const AdminAuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => {
    const savedToken = localStorage.getItem("admin_token");
    return savedToken ? savedToken : null;
  });

  const login = (newToken) => {
    setToken(newToken);
    localStorage.setItem("admin_token", newToken);
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem("admin_token");
  };

  const currentPath = window.location.pathname;
  if (!token && currentPath !== "/admin/login") {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <AdminAuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
};
