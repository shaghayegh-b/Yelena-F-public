import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import imgporo from "../../assets/adminImg/11.png";

import iconWalet from "../../assets/adminImg/iconWalet.png";
import iconLeftEmail from "../../assets/adminImg/iconLeftEmail.png";

import iconStar from "../../assets/adminImg/iconStar.png";
import totalScore from "../../assets/adminImg/totalScore.png";
import iconMultiplier from "../../assets/adminImg/iconMultiplier.png";

import iconFeadback from "../../assets/adminImg/iconFeadback.png";
import iconFriend from "../../assets/adminImg/iconFriend.png";

import { FaArrowLeft, FaBug, FaTasks, FaCog } from "react-icons/fa";
import { HiUsers } from "react-icons/hi";
import { MdOutlineFeedback } from "react-icons/md";
import { AiOutlineExclamationCircle } from "react-icons/ai";
import { useLogin } from "../../context/LoginProvider/LoginProvider";
import IconGoogle from "../../assets/IconNavbar/googleicon.png";
import axios from "axios";
const BACKEND_EXTERNAL_LOGIN_URL =
  "https://freebridge.ir/api/AuthGoogle/ExternalLogin";

function ProfilePage() {
  const { token, exitLogin } = useLogin();
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  //   const navigate = useNavigate();
  useEffect(() => {
    setLoading(true);

    axios
      .get("https://freebridge.ir/api/UserProgress/Profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setUserProfile(response.data);
        console.log("✅ user profile:", response.data);
      })
      .catch((error) => {
        console.error("❌ خطا در دریافت اطلاعات:", error);
      })
      .finally(() => setLoading(false));
  }, [token]);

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
      <div className=" h-screen w-screen flex flex-col text-white">
        {/* Navbar */}
        <Navbar />
        <div className="flex flex-1 h-[calc(100vh-180px)] ">
          {/* <Sidebar /> */}
          <Sidebar />
          {/* main content */}
          <main className=" flex-1 overflow-y-auto p-[30px]">
            {token ? (
              <div className="  flex items-center justify-center">
                <div className=" h-full  ">
                  {loading ? (
                    <div className=" h-[calc(100vh-64px)] flex justify-center items-center">
                      <div className="spinner">
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                      </div>
                    </div>
                  ) : (
                    <div className="px-[40px] flex flex-col gap-[60px]">
                      {/* User Info */}
                      <div className="flex items-center gap-[25px]">
                        <img
                          src={userProfile.avatarUrl || imgporo}
                          alt="user avatar"
                          className="w-16 h-16 rounded-full border border-gray-700"
                        />
                        <div className="w-[55%] flex flex-col gap-[10px]">
                          <h2 className="text-lg font-semibold">
                            {userProfile.userName}
                          </h2>
                          <div className="flex justify-between items-baseline gap-[50px]">
                            <p className="text-gray-400 text-sm flex items-center gap-[5px]">
                              <span clssName="w-[1px] h-[10px] ">
                                <img
                                  src={iconLeftEmail}
                                  alt=""
                                  clssName="w-[1px] h-[10px] "
                                />
                              </span>
                              <span>{userProfile.email}</span>
                            </p>
                            <p className="text-gray-400 text-xs flex items-center gap-[5px]">
                              <span clssName="w-[1px] h-[10px] ">
                                <img
                                  src={iconWalet}
                                  alt=""
                                  clssName="w-[1px] h-[10px] "
                                />
                              </span>
                              <span>
                                WalletAddress :{" "}
                                {userProfile.walletAddress || "null"}
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-[25px] ">
                        <div className="bg-[#1b1b2f]  border-[1px] border-[#d9d9d940]    py-[15px] px-[30px] rounded-sm text-center flex justify-between items-center">
                          <div className="flex flex-col items-baseline gap-[10px]">
                            <p className=" ">rank</p>
                            <p className="">#{userProfile.rank || 1}</p>
                          </div>
                          <span className="bg-[#2c2d5d] p-[8px]   text-[#6960f8] rounded-sm ">
                            <img
                              src={iconStar}
                              alt=""
                              className="w-[20px] h-[20px]"
                            />
                          </span>
                        </div>

                        <div className="bg-[#1b1b2f]  border-[1px] border-[#d9d9d940]    py-[15px] px-[30px] rounded-sm text-center flex justify-between items-center">
                          <div className="flex flex-col items-baseline gap-[10px]">
                            <p className=" ">total Score</p>
                            <p className="">{userProfile.totalScore || 0}</p>
                          </div>
                          <span className="bg-[#2c2d5d] p-[8px]   text-[#6960f8] rounded-sm ">
                            <img
                              src={totalScore}
                              alt=""
                              className="w-[20px] h-[20px]"
                            />
                          </span>
                        </div>

                        <div className="bg-[#1b1b2f]  border-[1px] border-[#d9d9d940]    py-[15px] px-[30px] rounded-sm text-center flex justify-between items-center">
                          <div className="flex flex-col items-baseline gap-[10px]">
                            <p className=" ">multiplier</p>
                            <p className="">{userProfile.multiplier || 1}</p>
                          </div>
                          <span className="bg-[#2c2d5d] p-[8px]   text-[#6960f8] rounded-sm ">
                            <img
                              src={iconMultiplier}
                              alt=""
                              className="w-[20px] h-[20px]"
                            />
                          </span>
                        </div>
                      </div>

                      {/* Overview */}
                      <div className="flex flex-col gap-[19px] justify-center items-baseline py-[20px]">
                        <h3 className="text-lg font-[500] px-[37px]">
                          Overview
                        </h3>
                        <div className=" w-full flex flex-wrap justify-center items-center gap-y-[25px] gap-x-[25px]   ">
                          {[
                            {
                              icon: <FaTasks />,
                              label: "TaskDone",
                              value: userProfile.taskDoneCount,
                            },
                            {
                              icon: <FaBug />,
                              label: "BugReport",
                              value: userProfile.bugReportsCount,
                            },
                            {
                              icon: <FaCog />,
                              label: "Created Token",
                              value: userProfile.createdTokensCount,
                            },
                            {
                              icon: <img src={iconFeadback} alt="" />,
                              label: "Feedback",
                              value: userProfile.feedBacksCount,
                            },
                            {
                              icon: <img src={iconFriend} alt="" />,
                              label: "Invited Friend",
                              value: userProfile.invitedFriendsCount,
                            },
                          ].map((item, i) => (
                            <div
                              key={i}
                              className="w-[30%] flex items-center justify-between gap-[10px] bg-[#1b1f34]  border-[1px] border-[#d9d9d940]  py-[15px] px-[17px] rounded-sm"
                            >
                              <div className="flex items-center gap-[10px]">
                                <span className="p-[8px] bg-[#0B0F2A] rounded-sm text-[#6c63ff]">
                                  {item.icon}
                                </span>
                                <span>{item.label}</span>
                              </div>
                              <span className="text-gray-300 text-[120%]">
                                {item.value ?? 2}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Levels */}
                      <div className="border-[1px] border-[#d9d9d940] px-[20px] py-[15px] rounded-2xl flex  flex-col flex-wrap gap-[10px]">
                        <h3 className="text-lg font-[500] ">Levels</h3>
                        <div className="flex gap-[18px] items-center">
                          {[
                            {
                              label: "ActiveUser",
                              level: userProfile.levels[0].levelNumber || 0,
                            },
                            {
                              label: "Tester",
                              level: userProfile.levels[1].levelNumber || 0,
                            },
                            {
                              label: "Developer",
                              level: userProfile.levels[2].levelNumber || 0,
                            },
                            {
                              label: "Investor",
                              level: userProfile.levels[3].levelNumber || 0,
                            },
                          ].map((lvl, i) => (
                            <div
                              key={i}
                              className=" flex gap-[8px] items-baseline px-[20px] py-[15px] bg-[#252540] w-full border-[1px] border-[#d9d9d940]  rounded-xl"
                            >
                              <span>{lvl.label}</span>:
                              <span className="text-gray-300">
                                Level {lvl.level}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className=" h-full w-full flex items-center justify-center pb-[120px]">
                <div className="w-[55%] flex flex-col gap-[20px] justify-center items-center">
                  {" "}
                  <p>
                    You need to be logged in to view your profile. Please log in
                    to continue.
                  </p>
                  <button
                    onClick={token ? handleLogout : handleGoogleLogin}
                    className={`w-[fit-content] flex items-center gap-2 px-5 py-2 rounded-lg transition-all duration-300 transform
        ${token ? "bg-[#6C63FF] opacity-100" : "bg-[#6C63FF] opacity-100"}`}
                  >
                    {token ? (
                      "Logout"
                    ) : (
                      <>
                        <img
                          src={IconGoogle}
                          alt="Google"
                          className="w-5 h-5"
                        />
                        Connect with Google
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </>
  );
}
export default ProfilePage;
