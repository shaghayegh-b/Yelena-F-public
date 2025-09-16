import { useEffect } from "react";
import { useAdminAuth } from "../../../context/AdminAuthProvider/AdminAuthProvider";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const { token, logout } = useAdminAuth();
      const navigate = useNavigate();
  useEffect(() => {
    if (!token) {
      navigate("/admin/login");
    }
  }, [token, navigate]);
  return (
    <div>
      <h1 className="text-[185%] font-bold text-[#1cd6ce] mb-[10px] mt-[20px]">
        Admin Dashboard
      </h1>
      <p className="bg-[#f5f5f526]">توکن فعلی: {token}</p>
      <button
        onClick={logout}
        className="rounded-sm w-full m-[20px] self-center bg-[#0875cc] p-[10px] "
      >
        خروج
      </button>
    </div>
  );
}
export default AdminDashboard;
