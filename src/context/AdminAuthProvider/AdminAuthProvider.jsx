import { createContext, useContext, useState } from "react";
import { Navigate } from "react-router-dom";

const AdminAuthContext = createContext();

export const useAdminAuth = () => useContext(AdminAuthContext);

export const AdminAuthProvider = ({ children }) => {
const [token, setToken] = useState(() => {
    const savedToken = localStorage.getItem("admin_token");
    return savedToken ? savedToken : null;
  });

  if (!token) {
    // اگر توکن موجود نباشه، ریدایرکت به صفحه ورود
    return <Navigate to="/admin/login" replace />;
  }


  const login = (newToken) => {
    setToken(newToken);
    localStorage.setItem("admin_token", newToken);
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem("admin_token");
  };

  return (
    <AdminAuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
};
