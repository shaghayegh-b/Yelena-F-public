import React, { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useLogin } from "../../context/LoginProvider/LoginProvider";

export default function AuthCallback() {
  const { token, setToken, exitLogin } = useLogin();

  const location = useLocation();
  const [error, setError] = useState(null);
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
        <div
          style={{ color: "green", marginBottom: "10px", fontWeight: "bold" }}
        >
          ✅ ورود با موفقیت انجام شد.
        </div>
      )}
      {token && (
        <>
          <h2>توکن دریافت شده:</h2>
          <pre
            style={{
              background: "#f5f5f5",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            {token}
          </pre>
          <button
            onClick={() => {
              fetch("https://freebridge.ir/api/AuthGoogle/Logout", {
                method: "GET",
                headers: {
                  Authorization: `Bearer ${token}`, // توکن JWT که داری
                },
                credentials: "include", // اگر کوکی استفاده میشه
              })
                .then((res) => {
                  if (!res.ok) throw new Error("خروج با خطا مواجه شد");
                  exitLogin();
                  window.location.href = "/"; // بعد از خروج، بازگشت به صفحه ورود
                })
                .catch((err) => {
                  console.error("❌ جزئیات خطا:", err);
                  alert("❌ خطا هنگام خروج:\n" + err.message);
                });
            }}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              backgroundColor: "#d9534f",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#e22822ff")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#d9534f")
            }
          >
            خروج
          </button>
        </>
      )}
    </div>
  );
}
