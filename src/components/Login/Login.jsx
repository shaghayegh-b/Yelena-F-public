import { useGoogleLogin } from "@react-oauth/google";
import { memo, useState } from "react";
import "./Login.css";
import axios from "axios";

function Login() {
  const [isLogin, setIsLogin] = useState("");
  const [accessToken, setAccessToken] = useState();

  const handleLogin = useGoogleLogin({
    onSuccess: async (response) => {
      const token = response.access_token;
      setAccessToken(token);
      console.log("توکن گوگل:", token);
      try {
        // 1. CheckToken
        const checkRes = await axios.get(
          "https://freebridge.ir/api/AuthGoogle/CheckToken",
          {
            params: { token },
          }
        );
        console.log(" CheckToken پاسخ:", checkRes.data);

        // 2. ExternalLogin
        const loginRes = await axios.get(
          "https://freebridge.ir/api/AuthGoogle/ExternalLogin",
          {
            params: { token },
          }
        );
        console.log(" ExternalLogin پاسخ:", loginRes.data);
        setIsLogin(loginRes.data);

        // 3. CallBack
        const callbackRes = await axios.get(
          "https://freebridge.ir/api/AuthGoogle/CallBack",
          {
            params: { token },
          }
        );
        console.log("CallBack پاسخ:", callbackRes.data);
      } catch (error) {
        console.error(" خطا در فرآیند ورود:", error);
      }
    },
    onError: (error) => {
      console.error("Google login error:", error);
    },
    flow: "implicit", // چون فقط GET داریم و از access_token مستقیم استفاده می‌کنیم
  });

  const handleLogout = async () => {
    try {
      const res = await axios.get(
        "https://freebridge.ir/api/AuthGoogle/Logout",
        {
          params: { token: accessToken },
        }
      );
      console.log("خروج موفق:", res.data);

      // پاک کردن وضعیت کاربر
      setIsLogin(null);
      setAccessToken(null);
    } catch (error) {
      console.error("خطا در خروج:", error);
    }
  };

  return (
    <>
      <div className="Login">
        {!isLogin ? (
          <button className="Loginbtn" onClick={handleLogin}>
            ورود با گوگل
          </button>
        ) : (
          <div className="user-info Login">
            <p>سلام {isLogin}</p>{" "}
            <button className="Loginbtn" onClick={handleLogout}>
              خروج
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default memo(Login);
