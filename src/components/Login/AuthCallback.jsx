import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function AuthCallback() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState(null);
  const [token, setToken] = useState(null);
  const [success, setSuccess] = useState(false);

  const called = useRef(false);

  useEffect(() => {
    if (called.current) return;
    called.current = true;

    const params = new URLSearchParams(location.search);
    const email = params.get("email");
    const provider = params.get("provider");
    const providerKey = params.get("key");

    if (!email || !provider || !providerKey) {
      setError("مقادیر بازگشتی از گوگل ناقص هستند.");
      return;
    }

    fetch("https://freebridge.ir/api/AuthGoogle/CallBack", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        provider,
        providerKey,
      }),
    })
      .then(async (res) => {
        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(errorText || "خطا در ورود");
        }
        return res.json();
      })
      .then((data) => {
        console.log("✅ لاگین موفق", data);
        setToken(data.token);
        setSuccess(true);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
      });
  }, [location.search]);

  if (error) return <div style={{ color: "red" }}>❌ {error}</div>;

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      {!token && "🔐 در حال ورود از طریق گوگل..."}
      {success && (
        <div style={{ color: "green", marginBottom: "10px", fontWeight: "bold" }}>
          ✅ ورود با موفقیت انجام شد.
        </div>
      )}
      {token && (
        <>
          <h2>توکن دریافت شده:</h2>
          <pre style={{ background: "#f5f5f5", padding: "10px", borderRadius: "8px" }}>
            {token}
          </pre>
        </>
      )}
    </div>
  );
}
