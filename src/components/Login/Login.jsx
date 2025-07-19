import { useGoogleLogin } from "@react-oauth/google";
import { memo } from "react";
import "./Login.css";
import useLogin from "../../context/LoginProvider/useLogin";

function Login() {

const { loginUser ,isLogin,logoutUser} = useLogin();
console.log(isLogin);

  const handleLogin = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      loginUser(tokenResponse.access_token);
    },
    onError: (error) => {
      console.error("Google login error:", error);
    },
    flow: "implicit", // چون فقط GET داریم و از access_token مستقیم استفاده می‌کنیم
  });
  return (
    <><div className="Login">
      {!isLogin ? (
        <button className="Loginbtn" onClick={handleLogin}>
          ورود با گوگل
        </button>
      ) : (
        <>
          <div className="user-info Login">
            <img src={isLogin.picture} alt="profile" width={50} />
            <p>سلام {isLogin.name}</p>
            <p>{isLogin.email}</p>
            <button className="Loginbtn" onClick={logoutUser}>
              خروج
            </button>
          </div>
        </>
      )}</div>
    </>
  );
}

export default memo(Login);
