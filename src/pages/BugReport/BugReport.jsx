import { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import { useLogin } from "../../context/LoginProvider/LoginProvider";
import axios from "axios";
function BugReport() {
  const { token } = useLogin();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
  });

  const categories = [
    "Public",
    "CreateToken",
    "ManageToken",
    "Tutorial",
    "Profile",
    "Leaderboard",
    "Bug Report",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("اطلاعات فرم:", formData);
    console.log("توکن کاربر:", token); // لاگ کردن توکن برای تست

    if (!token) {
      alert("توکن پیدا نشد، لطفا وارد شوید.");
      return;
    }

   if (!formData.title.trim()) {
    alert("برای ارسال باید همه فیلدهارو پر کنی: فیلد Title خالیه، پرش کن");
    return;
  }
  if (!formData.category.trim()) {
    alert("برای ارسال باید همه فیلدهارو پر کنی: فیلد Category خالیه، پرش کن");
    return;
  }
  if (!formData.description.trim()) {
    alert("برای ارسال باید همه فیلدهارو پر کنی: فیلد Description خالیه، پرش کن");
    return;
  }

    try {
      const response = await axios.post(
        "https://freebridge.ir/api/BugReport/AddBugReport",
        {
          title: formData.title,
          description: formData.description,
          categoryName: formData.category,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log("پاسخ API:", response.data);
      alert("باگ ریپورت با موفقیت ارسال شد!");
      setFormData({ title: "", category: "", description: "" }); 
    } catch (error) {
      console.error("خطا در ارسال باگ:", error.response || error.message);
      alert("خطا در ارسال باگ، دوباره تلاش کنید.");
    }
  };

  console.log("اطلاعات فرم:", formData);
  console.log("توکن کاربر:", token); // لاگ کردن توکن برای تست

  return (
    <div className=" h-screen w-screen flex flex-col text-white">
      {/* Navbar */}
      <Navbar />

      <div className="flex flex-1  h-[calc(100vh-64px)] ">
        {/* <Sidebar /> */}
        <Sidebar />
        {/* main content */}
        <main className="flex-1 overflow-y-auto p-[37px] flex flex-col items-center justify-center ">
          <div className="w-[40%] mr-[80px] flex flex-col items-center justify-center">
            <h2 className="text-[185%] font-bold text-[#1cd6ce] mb-[10px] mt-[20px]">
              Bug Report
            </h2>
            <form
              onSubmit={handleSubmit}
              action="#"
              className="w-full rounded-xl p-[35px] flex flex-col items-start"
            >
              <label htmlFor="title" className="mb-[4px] text-[120%]">
                Title
              </label>
              <input
                id="title"
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full p-[8px] rounded-sm border-[1px] border-[#313143] bg-[#0b0f2a80] mb-[23px] h-[40px]"
              />
              <label htmlFor="category" className="mb-[4px] text-[120%]">
                Category
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full p-[8px] rounded-sm border-[1px] border-[#313143] bg-[#0b0f2a80] mb-[23px] h-[40px]"
              >
                <option
                  value=""
                  disabled
                  hidden
                  className="mb-[4px] text-[120%]"
                ></option>
                {categories.map((cat, index) => (
                  <option key={index} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <label htmlFor="description" className="mb-[4px] text-[120%]">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full p-[8px] rounded-sm border-[1px] border-[#313143] bg-[#0b0f2a80] mb-[23px] h-[140px]"
              />

              <button
                type="submit"
                className="rounded-sm w-full m-[20px] self-center bg-[#0875cc] p-[10px] "
              >
                Submit
              </button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
export default BugReport;
