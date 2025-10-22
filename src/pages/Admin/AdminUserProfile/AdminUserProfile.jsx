import { NavLink, useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useAdminAuth } from "../../../context/AdminAuthProvider/AdminAuthProvider";
import imgporo from "../../../assets/adminImg/11.png";

import iconWalet from "../../../assets/adminImg/iconWalet.png";
import iconLeftEmail from "../../../assets/adminImg/iconLeftEmail.png";

import iconStar from "../../../assets/adminImg/iconStar.png";
import totalScore from "../../../assets/adminImg/totalScore.png";
import iconMultiplier from "../../../assets/adminImg/iconMultiplier.png";

import iconFeadback from "../../../assets/adminImg/iconFeadback.png";
import iconFriend from "../../../assets/adminImg/iconFriend.png";

import { FaArrowLeft, FaBug, FaTasks, FaCog } from "react-icons/fa";
import { HiUsers } from "react-icons/hi";
import { MdOutlineFeedback } from "react-icons/md";
import { AiOutlineExclamationCircle } from "react-icons/ai";

function AdminUserProfile() {
  const { token, logout } = useAdminAuth();
  const { id } = useParams();
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    axios
      .post(`https://freebridge.ir/api/AdminPanel/Users/Profile/${id}`, null, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUserProfile(res.data);
        console.log(res.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id, token]);

  return (
    <div className=" h-screen w-screen flex flex-col text-white relative">
      {/* header */}
      <header className="Navbar h-[64px] w-full border-b-[.5px] border-b-[#51555c] py-[15px] px-[20px] bg-[#0B0F2A] flex justify-between items-center">
        <h2 className="font-bold">logo</h2>
        <div className="flex ">
          <button
            onClick={logout}
            className="rounded-sm w-[5rem] m-[20px] self-center bg-[#0875cc] p-[10px] "
          >
            logout
          </button>
        </div>
      </header>
      {/* main content */}
      <div className="flex flex-1  h-[calc(100vh-64px)] ">
        {/* sidebar */}
        <aside className="Sidebar bg-[#0B0F2A] flex flex-col justify-start h-[calc(100vh-64px)] overflow-y-auto">
          <ul className="flex flex-col gap-[20px]  px-[26px] py-[10px] overflow-y-auto max-h-[auto]">
            <li>
              <NavLink
                to="/admin/users"
                className="flex items-center gap-[9px]  pr-[17px] pl-[15px] py-[9px] w-[fit-content] rounded-xl cursor-pointer"
              >
                <HiUsers />
                Users
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/feedbacks"
                className="flex items-center gap-[9px]  pr-[17px] pl-[15px] py-[9px] w-[fit-content] rounded-xl cursor-pointer"
              >
                <MdOutlineFeedback
                  size="25"
                  alt="Bug Report"
                  className="w-[25px]"
                />
                Feedbacks
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/bugreports"
                className="flex items-center gap-[9px]  pr-[17px] pl-[15px] py-[9px] w-[fit-content] rounded-xl cursor-pointer"
              >
                <AiOutlineExclamationCircle
                  size="25"
                  alt="Bug Report"
                  className="w-[25px]"
                />
                BugReports
              </NavLink>
            </li>
          </ul>
        </aside>
        <main className="AdminUserProfile flex-1 overflow-y-auto p-[30px] relative">
          {loading ? (
            <div className="h-[100vh] flex justify-center items-center">
              <div className="spinner">
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
              </div>
            </div>
          ) : !userProfile ? (
            <div className="flex justify-center items-center h-screen w-screen ">
              User not found
            </div>
          ) : (
            <div>
              {/* Back */}
              <div
                onClick={() => navigate("/admin/users")}
                className="flex items-center gap-[10px] w-[fit-content] text-gray-300 cursor-pointer hover:text-white mb-6"
              >
                <FaArrowLeft /> Back
              </div>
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
                          WalletAddress : {userProfile.walletAddress || "null"}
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
                <div className="flex flex-col gap-[19px] justify-center items-baseline py-[20px]  bg-[#1b1f34]  border-[1px] border-[#d9d9d940]  py-[15px] px-[17px] rounded-sm">
                  <h3 className="text-lg font-[500] px-[10px]">Overview</h3>
                  <div className=" w-full flex flex-col justify-center items-center gap-y-[25px] gap-x-[25px]  ">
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
                        icon: <img src={iconFeadback} alt="iconFeadback" className="h-full"/>,
                        label: "Feedback",
                        value: userProfile.feedBacksCount,
                      },
                      {
                        icon: <img src={iconFriend} alt="iconFriend" className="h-full"/>,
                        label: "Invited Friend",
                        value: userProfile.invitedFriendsCount,
                      },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="w-full flex items-center justify-between gap-[10px]"
                      >
                        <div className="flex items-center gap-[10px] w-[25%]">
                          <span className="w-[35px] h-[35px] p-[8px] bg-[#0B0F2A] rounded-sm text-[#6c63ff]">
                            {item.icon}
                          </span>
                          <span className="w-[fit-content]">{item.label}</span>
                        </div>
                        <span className="text-gray-300 text-[120%] flex-3 flex justify-center items-center self-end">
                          {item.value ?? 2}
                        </span>
                        <button
                            // onClick={() => navigate()}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1 rounded-lg shadow"
                          >
                            ▶ View
                          </button>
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
                        <span className="text-gray-300">Level {lvl.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default AdminUserProfile;
