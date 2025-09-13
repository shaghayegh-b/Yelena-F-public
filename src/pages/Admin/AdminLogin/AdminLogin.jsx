import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminLogin.css";
import { useAdminAuth } from "../../../context/AdminAuthProvider/AdminAuthProvider";
import { useNavigate } from "react-router-dom";
function AdminLogin() {
  const { login, token } = useAdminAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    password: "",
  });
  useEffect(() => {
    if (token) {
      navigate("/admin/dashboard");
    }
  }, [token, navigate]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log("اطلاعات فرم:", formData);

    if (!formData.name.trim()) {
      alert("برای ارسال باید همه فیلدهارو پر کنی: فیلد name خالیه، پرش کن");
      setLoading(false);
      return;
    }

    if (!formData.password.trim()) {
      alert("برای ارسال باید همه فیلدهارو پر کنی: فیلد password خالیه، پرش کن");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        "https://freebridge.ir/api/AdminPanel/Login",
        {
          userName: formData.name,
          password: formData.password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("پاسخ API:", response.data.token);
      login(response.data.token);
      alert("یوزر پسورد با موفقیت ارسال شد!");
      window.location.href = "/admin/dashboard";
    } catch (error) {
      if (error.response) {
        console.error("خطای API:", error.response.data);
      } else {
        console.error("خطای غیرمنتظره:", error.message);
      }
      alert("خطا در ارسال یوزر پسورد, دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  };

  console.log("اطلاعات فرم:", formData);

  return (
    <main
      className={`flex-1 h-screen p-[37px] flex flex-col items-center justify-center relative `}
    >
      {loading && (
        <div className=" absolute">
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
      <div
        className={`w-[50%] h-[100%] flex flex-col items-center justify-center  ${
          loading ? "opacity-[24%]" : ""
        }`}
      >
        <h2 className="text-[185%] font-bold text-[#1cd6ce] mb-[10px] mt-[20px]">
          Admin Panel Login
        </h2>
        <form
          onSubmit={handleSubmit}
          action="#"
          className="w-full rounded-xl p-[35px] flex flex-col items-start"
        >
          <label htmlFor="name" className="mb-[4px] text-[120%]">
            Username
          </label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-[8px] rounded-sm border-[1px] border-[#313143] bg-[#0b0f2a80] mb-[23px] h-[40px]"
          />
          <label htmlFor="password" className="mb-[4px] text-[120%]">
            Password
          </label>
          <input
            id="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-[8px] rounded-sm border-[1px] border-[#313143] bg-[#0b0f2a80] mb-[23px] h-[40px]"
          />

          <button
            type="submit"
            disabled={loading}
            className="rounded-sm w-full m-[20px] self-center bg-[#0875cc] p-[10px] "
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
}
export default AdminLogin;
