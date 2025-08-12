// src/context/LoginProvider.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

const LoginContext = createContext();

export function LoginProvider({ children }) {
  const [token, setToken] = useState(() => {
    return localStorage.getItem("token") || null;
  });

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  function exitLogin() {
    setToken("");
  }
  return (
    <LoginContext.Provider value={{ token, setToken, exitLogin }}>
      {children}
    </LoginContext.Provider>
  );
}

export function useLogin() {
  return useContext(LoginContext);
}
