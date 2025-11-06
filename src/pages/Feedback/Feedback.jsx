import { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import { useLogin } from "../../context/LoginProvider/LoginProvider";
import axios from "axios";
function Feedback() {
  const { token } = useLogin();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });



  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("اطلاعات فرم:", formData);
    console.log("توکن کاربر:", token);

    if (!token) {
      alert("Token not found, please sign in.");
      return;
    }

   if (!formData.title.trim()) {
    alert("You must fill in all fields to submit: Title field is empty, skip it");
    return;
  }
  if (!formData.description.trim()) {
    alert("You must fill in all fields to submit: Description field is empty, skip it");
    return;
  }

    try {
      const response = await axios.post(
        "https://freebridge.ir/api/FeedBack/FeedBacks/Add",
        {
          title: formData.title,
          description: formData.description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log("پاسخ API:", response.data);
      alert("Feedback sent successfully!");
      setFormData({ title: "", description: "" });
    } catch (error) {
      console.error("خطا در ارسال فیدبک:", error.response || error.message);
      alert("Error sending feedback, please try again.");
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
              Feedback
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
export default Feedback;
