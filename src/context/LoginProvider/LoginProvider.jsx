// src/context/LoginProvider.jsx
import React, { useState } from "react";
import axios from "axios";
import LoginContext from "./LoginContext";

const LoginProvider = ({ children }) => {
  const [isLogin, setIsLogin] = useState(null);

  const loginUser = async (token) => {
    try {
      const { data } = await axios.get(
        `https://freebridge.ir/api/AuthGoogle/CheckToken?access_token=${token}`
      );
      setIsLogin(data);
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);
    }
  };

  const logoutUser = async () => {
    try {
      await axios.get("https://freebridge.ir/api/AuthGoogle/Logout");
      setIsLogin(null);
    } catch (error) {
      console.error("Logout error:", error.response?.data || error.message);
    }
  };

  return (
    <LoginContext.Provider value={{ isLogin, loginUser, logoutUser }}>
      {children}
    </LoginContext.Provider>
  );
};

export default LoginProvider;
