import { HiUsers } from "react-icons/hi";
import { NavLink, useNavigate } from "react-router-dom";
import { MdOutlineFeedback } from "react-icons/md";
import { AiOutlineExclamationCircle } from "react-icons/ai";

import { useEffect, useState } from "react";
import { useAdminAuth } from "../../../context/AdminAuthProvider/AdminAuthProvider";

import axios from "axios";
function AdminUsersPage() {
  const { token, logout } = useAdminAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    console.log("Admin token:", token);
    setLoading(true);

    axios
      .get("https://freebridge.ir/api/AdminPanel/Users/AllUsers", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        console.log("Users:", response);
        setUsers(response.data);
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
        {/* AdminUsersPage */}
        <main className="AdminUsersPage flex-1 overflow-y-auto p-[30px] relative">
          <div className="  flex items-center justify-center">
            <div className="w-[95%] h-full mr-[20px] ">
              <h1 className="text-[175%] text-[#1cd6ce] font-[600]">Users </h1>

              <div className="w-full flex flex-col items-center justify-center p-6">
                {/* table */}
                <table className="w-full text-left text-white bg-[#1e293b] rounded-2xl shadow-lg p-6 table-fixed">
                  <thead>
                    <tr className="border-b border-gray-700 text-gray-300">
                      <th className="p-3 w-2/5">Username</th>
                      <th className="p-3 w-2/5">Email</th>
                      <th className="p-3 w-1/5 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedUsers.map((user, index) => (
                      <tr
                        key={index}
                        className="border-b w-full border-gray-700 hover:bg-[#334155] transition"
                      >
                        <td className="p-3 overflow-hidden whitespace-nowrap text-ellipsis max-w-[200px]">
                          {user.userName}
                        </td>
                        <td className="p-3 overflow-hidden whitespace-nowrap text-ellipsis max-w-[200px]">
                          {user.email}
                        </td>
                        <td className="p-3 text-center">
                          <button
                            onClick={() => navigate(`/admin/users/${user.id}`)}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1 rounded-lg shadow"
                          >
                            ▶ View
                          </button>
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
        </main>
      </div>
    </div>
  );
}
export default AdminUsersPage;
