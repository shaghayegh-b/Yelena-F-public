import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

import { useLogin } from "../../context/LoginProvider/LoginProvider";
import IconGoogle from "../../assets/IconNavbar/googleicon.png";
import axios from "axios";
const BACKEND_EXTERNAL_LOGIN_URL =
  "https://freebridge.ir/api/AuthGoogle/ExternalLogin";

function AllTask() {
  const { token, exitLogin } = useLogin();
  const [alltask, setAllTask] = useState(null);
  const [loading, setLoading] = useState(true);
  //   const navigate = useNavigate();
  useEffect(() => {
    setLoading(true);

    axios
      .get("https://freebridge.ir/api/UserProgress/Tasks/Done", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setAllTask(response.data);
        console.log("✅ user task:", response.data);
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
        if (!res.ok) throw new Error("Exit encountered an error");
        exitLogin();
      })
      .catch((err) => {
        console.error("❌ خطا در خروج:", err);
      });
  };

  const [page, setPage] = useState(1);
  const itemsPerPage = 10;
  const startIndex = (page - 1) * itemsPerPage;
  const paginatedTasks = alltask
    ? alltask.slice(startIndex, startIndex + itemsPerPage)
    : [];
  const totalPages = alltask ? Math.ceil(alltask.length / itemsPerPage) : 0;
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
                    <div className=" flex flex-col gap-[10px]">
                      <h2 className="text-[120%] font-[600]">All Tasks</h2>
                      <div className="w-full flex flex-col items-center justify-center p-6">
                        {/* table */}
                        <table className="w-full text-left text-white rounded-2xl shadow-lg p-6 table-fixed">
                          <thead>
                            <tr className="border-b border-[#3d3d55] text-[#c1c1c6]">
                              <th className="p-3 w-1/8  text-center">TaskNumber</th>
                              <th className="p-3 w-2/8  text-center">TaskName</th>
                              <th className="p-3 w-1/8 text-center">
                                Multiplier
                              </th>
                              <th className="p-3 w-1/8 text-center">Score</th>
                              <th className="p-3 w-2/8">Date</th>
                            </tr>
                          </thead>
                          <tbody>
                            {paginatedTasks.map((task, index) => (
                              <tr
                                key={index}
                                className="border-b w-full border-[#3d3d55] hover:bg-[#334155] transition"
                              >
                                <td className=" text-center p-3 overflow-hidden whitespace-nowrap text-ellipsis max-w-[200px]">
                                  {task.taskItemId}
                                </td>
                                <td className=" text-center p-3 overflow-hidden whitespace-nowrap text-ellipsis max-w-[200px]">
                                  {task.taskName}
                                </td>
                                <td className=" text-center p-3 overflow-hidden whitespace-nowrap text-ellipsis max-w-[200px]">
                                  {task.multiplier}
                                </td>
                                <td className=" text-center p-3 overflow-hidden whitespace-nowrap text-ellipsis max-w-[200px]">
                                  +{task.totalScore}
                                </td>
                                <td className="p-3 overflow-hidden whitespace-nowrap text-ellipsis max-w-[200px]">
                                  {task.timesDone}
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
export default AllTask;
