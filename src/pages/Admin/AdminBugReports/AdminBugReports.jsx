import axios from "axios";
import React, { useEffect, useState } from "react";
import { HiUsers } from "react-icons/hi";
import { NavLink } from "react-router-dom";
import { MdOutlineFeedback } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { AiOutlineExclamationCircle } from "react-icons/ai";

import { useAdminAuth } from "../../../context/AdminAuthProvider/AdminAuthProvider";

function AdminBugReports() {
  const [expandedRow, setExpandedRow] = useState(null);
  const [scores, setScores] = useState({});
  const { token, logout } = useAdminAuth();
  const [bugReports, setBugReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const toggleRow = (id) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  useEffect(() => {
    setLoading(true);
    axios
      .get("https://freebridge.ir/api/AdminPanel/BugReports", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        console.log("BugReports:", response);
        setBugReports(response.data);
      })
      .catch((error) => {
        console.error("Error fetching bugReports:", error);
      })
      .finally(() => setLoading(false));
  }, []);
  const handleSubmitScore = async (bugReport) => {
    const score = scores[bugReport.id];
    if (!score) {
      alert("Please select a score before submitting.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        "https://freebridge.ir/api/AdminPanel/Users/AddScore",
        {
          userId: bugReport.userId,
          itemId: bugReport.id,
          itemType: "BugReport",
          score: Number(score),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Score submitted successfully:", res.data);
      alert("Bug report submitted successfully!");

      // حذف از لیست بعد از ثبت موفق
      setBugReports((prev) => prev.filter((item) => item.id !== bugReport.id));
    } catch (error) {
      console.log("Server error:", error.response?.data);
      alert("Error in recording points!");
    } finally {
      setLoading(false);
    }
  };
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;
  const startIndex = (page - 1) * itemsPerPage;
  const paginatedBugReports = bugReports.slice(
    startIndex,
    startIndex + itemsPerPage
  );
  const totalPages = Math.ceil(bugReports.length / itemsPerPage);

  return (
    <div className=" h-screen w-screen flex flex-col text-white relative">
      {loading && (
        <div className=" absolute inset-0 flex justify-center items-center bg-[#0b0b1061] z-2">
          <div className="spinner">
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>
      )}
      {/* header */}
      <header className="Navbar h-[64px] w-full border-b-[.5px] border-b-[#51555c] py-[15px] px-[20px] bg-[#0B0F2A] flex justify-between items-center">
        <h2 className="font-bold">dashboard</h2>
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
        {/* AdminBugReports */}
        <main className="AdminBugReports flex-1 overflow-y-auto p-[30px] relative">
          <div className="  flex items-center justify-center">
            <div className="w-[80%] h-full mr-[20px] ">
              <div className="w-full flex flex-col items-center justify-center p-6">
                {/* table */}
                <table className=" w-full text-left text-white table-fixed bg-[#1e293b]  rounded-2xl shadow-lg p-6 ">
                  <thead>
                    <tr className="border-b border-gray-700 text-gray-300">
                      <th className="p-3 w-2/5">Category</th>
                      <th className="p-3 w-2/5">Title</th>
                      <th className="p-3 w-2/5"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedBugReports.map((bug, index) => (
                      <React.Fragment key={bug.id}>
                        {/* Main row */}
                        <tr
                          className={`hover:bg-[#334155] transition cursor-pointer relative ${
                            index !== paginatedBugReports.length - 1
                              ? "after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-[#2d3748]"
                              : ""
                          }`}
                          onClick={() => toggleRow(bug.id)}
                        >
                          <td className="p-3 text-gray-300">
                            {bug?.category?.name ?? "—"}
                          </td>
                          <td className="p-3 text-gray-200">{bug.title}</td>
                          <td className="p-3 flex justify-end">
                            <button
                              className={`self-end w-8 h-8 flex items-center justify-center rounded-full border border-gray-700 transition-transform duration-300 ${
                                expandedRow === bug.id ? "rotate-180" : ""
                              }`}
                            >
                              <IoIosArrowDown
                                className={`transition-transform ${
                                  expandedRow === bug.id ? "text-[#5d00ff]" : ""
                                }`}
                              />
                            </button>
                          </td>
                        </tr>

                        {/* Details row (dropdown) */}
                        {expandedRow === bug.id && (
                          <tr className="bg-[#1e293b]/80 border-b border-gray-700">
                            <td colSpan="3" className="p-4 relative">
                              <div className="absolute left-0 top-0 w-[86%] h-[1px] mx-[20px]  bg-[#46474854]"></div>
                              <div className="w-full flex items-center gap-4">
                                <p className="p-[10px] bg-[#1B1F34] w-[50%] text-gray-300 border-gray-700 rounded-2xl">
                                  {bug.description}
                                </p>

                                <div className=" flex flex-col">
                                  <label className="text-gray-400 p-[5px]">
                                    Score
                                  </label>
                                  <select
                                    value={scores[bug.id] || ""}
                                    onChange={(e) =>
                                      setScores((prev) => ({
                                        ...prev,
                                        [bug.id]: e.target.value,
                                      }))
                                    }
                                    className="w-[135px] bg-[#1B1F34]  border border-gray-700 rounded-lg px-2 py-1 text-gray-200"
                                  >
                                    <option value="" disabled>
                                      Choose
                                    </option>
                                    <option value="0">0</option>
                                    <option value="100">100</option>
                                    <option value="300">300</option>
                                    <option value="1000">1000</option>
                                  </select>
                                </div>

                                <button
                                  className="bg-[#6C63FF] hover:bg-[#5851db] text-white px-4 py-1 rounded-lg shadow"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleSubmitScore(bug);
                                    console.log("Submit score for:", bug.id);
                                  }}
                                >
                                  Submit
                                </button>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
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
        </main>
      </div>
    </div>
  );
}
export default AdminBugReports;
