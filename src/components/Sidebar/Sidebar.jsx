import { memo } from "react";
import iconPorofile from "../../assets/img/iconPorofile.png";
import BugReport from "../../assets/img/BugReport.png";
import Leaderboard from "../../assets/img/Leaderboard.png";
import { MdKeyboardArrowDown } from "react-icons/md";
function Sidebar() {
  return (
    <>
      <aside className="Sidebar px-[20px]  overflow-hidden w-1/6 bg-[#0B0F2A] py-6 flex flex-col justify-start">
        <ul className="flex flex-col gap-[28px]">
          <li>
            <a href="#" className="flex items-center gap-[9px]">
              <img src={iconCreatetoken} alt="" className="w-[25px]" /> Create
              Token
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center gap-[9px]">
              <img src={iconPorofile} alt="" className="w-[25px]" /> Profile
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center gap-[9px]">
              <img src={BugReport} alt="" className="w-[25px]" /> Bug Report
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center gap-[9px]">
              <img src={Leaderboard} alt="" className="w-[25px]" /> Leaderboard
            </a>
          </li>
        </ul>
      </aside>
    </>
  );
}
export default memo(Sidebar);
