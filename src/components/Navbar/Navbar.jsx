import { memo } from "react";

import IconGoogle from "../../assets/IconNavbar/googleicon.png";
import { useLogin } from "../../context/LoginProvider/LoginProvider";

const BACKEND_EXTERNAL_LOGIN_URL =
  "https://freebridge.ir/api/AuthGoogle/ExternalLogin";

function Navbar() {
  const { token, exitLogin } = useLogin();

  const handleGoogleLogin = () => {
    window.location.href = BACKEND_EXTERNAL_LOGIN_URL;
  };

  const handleLogout = () => {
    fetch("https://freebridge.ir/api/AuthGoogle/Logout", {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) throw new Error("خروج با خطا مواجه شد");
        exitLogin();
      })
      .catch((err) => {
        console.error("❌ خطا در خروج:", err);
      });
  };
  return (
    <>
      <header className="Navbar h-[64px] w-full border-b-[.5px] border-b-[#51555c] py-[15px] px-[20px] bg-[#0B0F2A] flex justify-between items-center">
        <h2 className="font-bold">Logo</h2>
        <div className="flex items-center gap-[10px]">
          <button className="flex items-center   text-[#1cd6ce] py-[5px] px-[15px] rounded-xl  ">
            Sonic Network
          </button>

          <div className="flex items-center">
            <button
              onClick={token ? handleLogout : handleGoogleLogin}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg transition-all duration-300 transform
        ${token ? "bg-[#6C63FF] opacity-100" : "bg-[#6C63FF] opacity-100"}`}
            >
              {token ? (
                "Logout"
              ) : (
                <>
                  <img src={IconGoogle} alt="Google" className="w-5 h-5" />
                  Connect with Google
                </>
              )}
            </button>
          </div>

          <button className=" bg-[#0875CC] py-[6px] px-[15px] rounded-sm  ">
            Connect Wallet
          </button>
        </div>
      </header>
    </>
  );
}
export default memo(Navbar);
