import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

import { useLogin } from "../../context/LoginProvider/LoginProvider";

import IconGoogle from "../../assets/IconNavbar/googleicon.png";
const BACKEND_EXTERNAL_LOGIN_URL =
  "https://freebridge.ir/api/AuthGoogle/ExternalLogin";
function LeaderboardPage() {
  const { token, exitLogin } = useLogin();
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log("Admin token:", token);
    setLoading(true);
    axios
      .get("https://freebridge.ir/api/UserProgress/LeaderBoard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        console.log("Users:", response.data);
        setUsers(response.data.allUsers);
        setCurrentUser(response.data.currentUser);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      })
      .finally(() => setLoading(false));
  }, []);

  const [page, setPage] = useState(1);
  const itemsPerPage = 10;
  const startIndex = (page - 1) * itemsPerPage;
  const paginatedUsers = users.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(users.length / itemsPerPage);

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
        if (!res.ok) throw new Error("Exit encountered an error.");
        exitLogin();
      })
      .catch((err) => {
        console.error("❌ Error on exit:", err);
      });
  };
  return (
    <>
      <div className=" h-screen w-screen flex flex-col text-white relative">
        {/* Navbar */}
        <Navbar />

        <div className="flex flex-1  h-[calc(100vh-64px)] ">
          {/* <Sidebar /> */}
          <Sidebar />
          {/* main content */}
          <main className="AdminUsersPage flex-1 overflow-y-auto p-[30px] relative">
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
                    <div className="  flex items-center justify-center">
                      <div className="w-[95%] h-full mr-[20px] ">
                        <div>
                          <h2 className="text-[120%] font-[600]">My Score :</h2>
                          <div className="text-gray-300 flex gap-[20px] py-[10px] pb-[13px]">
                            <p>Rank : {currentUser.rank}</p>
                            <span className="text-gray-600">|</span>
                            <p>Username : {currentUser.userName}</p>
                            <span className="text-gray-600">|</span>
                            <p>Multiplier : {currentUser.multiplier}</p>
                            <span className="text-gray-600">|</span>
                            <p>Total Score : {currentUser.totalScore}</p>
                          </div>
                        </div>
                        <hr className="border-t-2 border-dashed border-[#4a5565] my-4" />

                        <div className="w-full flex flex-col items-center justify-center p-6">
                          {/* table */}
                          <table className="w-full text-left text-white rounded-2xl p-6 table-fixed">
                            <thead>
                              <tr className=" bg-[#204889]  text-gray-300">
                                <th className="text-center p-3 w-1/5 rounded-l-2xl">
                                  Rank
                                </th>
                                <th className=" p-3 w-2/5">Username</th>
                                <th className="text-center p-3 w-1/5 ">
                                  Multiplier
                                </th>
                                <th className="text-center p-3 w-1/5 rounded-r-2xl">
                                  Total Score
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {paginatedUsers.map((user, index) => (
                                <tr
                                  key={index}
                                  className="border-b w-full border-gray-700 hover:bg-[#334155] transition"
                                >
                                  <td className="text-center p-3 overflow-hidden whitespace-nowrap text-ellipsis max-w-1/5">
                                    {user.rank}
                                  </td>
                                  <td className=" p-3 overflow-hidden whitespace-nowrap text-ellipsis max-w-2/5">
                                    {user.userName}
                                  </td>
                                  <td className="text-center p-3 overflow-hidden whitespace-nowrap text-ellipsis max-w-1/5">
                                    {user.multiplier}
                                  </td>
                                  <td className="text-center p-3 overflow-hidden whitespace-nowrap text-ellipsis max-w-1/5">
                                    {user.totalScore}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>

                          {/* Pagination */}
                          <div className="flex justify-center mt-4 space-x-2">
                            {Array.from({ length: totalPages }, (_, i) => (
                              <button
                                key={i}
                                onClick={() => setPage(i + 1)}
                                className={`px-3 py-1 rounded-lg shadow transition ${
                                  page === i + 1
                                    ? "bg-indigo-600 text-white"
                                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                                }`}
                              >
                                {i + 1}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className=" h-full w-full flex items-center justify-center pb-[120px]">
                <div className="w-[55%] flex flex-col gap-[20px] justify-center items-center">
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
export default LeaderboardPage;
