// src/context/useLogin.js
import { useContext } from "react";
import LoginContext from "./LoginContext";

const useLogin = () => useContext(LoginContext);

export default useLogin;
