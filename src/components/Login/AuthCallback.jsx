import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useLogin } from "../../context/LoginProvider/LoginProvider";

export default function AuthCallback() {
  const { setToken } = useLogin();
  const location = useLocation();
  const [error, setError] = useState(null);
  const called = useRef(false);

  const navigate = useNavigate();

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
        navigate("/");
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
      });
  }, [location.search]);

  if (error) return <div style={{ color: "red" }}>❌ {error}</div>;

  return (
    <div className="flex justify-center items-center h-[100vh]">
      <div className="flex justify-center items-center gap-[10px]">
        <span>🔐 Signing in via Google</span>
        <span className="flex space-x-1">
          <span className="w-[5px] h-[5px] bg-[#0875CC] rounded-full animate-bounce"></span>
          <span className="w-[5px] h-[5px] bg-[#0875CC] rounded-full animate-bounce [animation-delay:-.3s]"></span>
          <span className="w-[5px] h-[5px] bg-[#0875CC] rounded-full animate-bounce [animation-delay:-.6s]"></span>
        </span>
      </div>
    </div>
  );
}
