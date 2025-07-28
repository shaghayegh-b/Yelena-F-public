// ./components/Login.tsx
import React from "react";

const BACKEND_EXTERNAL_LOGIN_URL = "https://freebridge.ir/api/AuthGoogle/ExternalLogin";

export default function Login() {
  const handleGoogleLogin = () => {
    window.location.href = BACKEND_EXTERNAL_LOGIN_URL;
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "sans-serif",
      }}
    >
      <h1>ورود به سایت</h1>
      <button
        onClick={handleGoogleLogin}
        style={{
          margin : "10vh",
          padding: "12px 24px",
          fontSize: "16px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#4285F4",
          color: "#fff",
          cursor: "pointer",
          boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
          transition: "0.3s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#3367D6")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#4285F4")}
      >
        ورود با گوگل
      </button>
    </div>
  );
}
