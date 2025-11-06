import { memo, useEffect, useState } from "react";
import iconCreatetoken from "../../assets/IconSidebar/iconCreatetoken.png";
import iconPorofile from "../../assets/IconSidebar/iconPorofile.png";
import Tutorial from "../../assets/IconSidebar/Tutorial.png";
import BugReport from "../../assets/IconSidebar/BugReport.png";
import { MdOutlineFeedback } from "react-icons/md";
import Leaderboard from "../../assets/IconSidebar/Leaderboard.png";

import AddMetamask from "../../assets/IconSidebar/AddMetamask.png";
import CreateWallet from "../../assets/IconSidebar/CreateWallet.png";
import AddSonic from "../../assets/IconSidebar/AddSonic.png";
import ChangeChain from "../../assets/IconSidebar/ChangeChain.png";
import ConnectWallet from "../../assets/IconSidebar/ConnectWallet.png";
import CreateToken from "../../assets/IconSidebar/CreateToken.png";
import Airdrop from "../../assets/IconSidebar/Airdrop.png";
import Points from "../../assets/IconSidebar/Points.png";
import BugReportchild from "../../assets/IconSidebar/BugReportchild.png";

import { NavLink, useLocation, useNavigate } from "react-router-dom";
import "./Sidebar.css";
import { GrTasks } from "react-icons/gr";
import { FaTasks } from "react-icons/fa";
function Sidebar() {
  const [tutorial, setTutorial] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (location.pathname.startsWith("/tutorial")) {
      setTutorial(true);
    }
  }, [location]);

  const handleTutorialClick = () => {
    if (tutorial) {
      setTutorial(false);
    } else {
      if (!location.pathname.startsWith("/tutorial/")) {
        navigate("/tutorial/Add%20Metamask");
        setTimeout(() => setTutorial(true), 20);
      } else {
        setTutorial(true);
      }
    }
  };

  return (
    <>
      <aside className="Sidebar bg-[#0B0F2A] flex flex-col justify-start h-[calc(100vh-64px)] overflow-y-auto">
        <ul className="flex flex-col gap-[20px]  px-[26px] py-[5px] overflow-y-auto max-h-[auto]">
          <li>
            <NavLink
              to="/token-page"
              className="flex items-center gap-[9px]  pr-[17px] pl-[15px] py-[9px] w-[fit-content] rounded-xl cursor-pointer"
            >
              <img
                src={iconCreatetoken}
                alt="Create Token"
                className="w-[25px]"
              />
              Create Token
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/profile"
              className="flex items-center gap-[9px]  pr-[17px] pl-[15px] py-[9px] w-[fit-content] rounded-xl cursor-pointer"
            >
              <img src={iconPorofile} alt=" Profile" className="w-[25px]" />{" "}
              Profile
            </NavLink>
          </li>
          {/* Tutorial with toggle */}
          <li onClick={handleTutorialClick}>
            <div
              className={`
                ${tutorial ? "bg-[#0875cc]" : ""}
                flex items-center gap-[9px]  pr-[17px] pl-[15px] py-[9px] w-[fit-content] rounded-xl cursor-pointer`}
            >
              <img src={Tutorial} alt="Tutorial" className="w-[25px]" />
              Tutorial
            </div>
          </li>
          {/* Tutorial Submenu */}
          <div className={`${tutorial ? "" : "hidden"}`}>
            <ul
              className={`TutorialSubmenu flex flex-col gap-[15px] pl-[8px] overflow-hidden  transition-[max-height] duration-1000 ease-in-out
          ${tutorial ? "max-h-[30rem]" : "max-h-0 gap-0 py-0 my-[-14px]"}`}
            >
              {[
                { icon: AddMetamask, text: "Add Metamask" },
                { icon: CreateWallet, text: "Create Wallet" },
                { icon: AddSonic, text: "Add Sonic" },
                { icon: ChangeChain, text: "Change Chain" },
                { icon: ConnectWallet, text: "Connect Wallet" },
                { icon: CreateToken, text: "Create Token" },
                { icon: Airdrop, text: "Airdrop" },
                { icon: Points, text: "Points" },
                { icon: BugReportchild, text: "Bug Report" },
              ].map(({ icon, text }, idx) => (
                <li key={idx} className={`text-[90%] `}>
                  <NavLink
                    to={`/tutorial/${text}`}
                    className="flex items-center gap-[9px]  pr-[15px] pl-[13px] py-[8px] rounded-xl hover:bg-[#272e59] w-[fit-content]"
                  >
                    <img src={icon} alt={text} className="w-[20px]" />
                    {text}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <li>
            <NavLink
              to="/bugreport"
              className="flex items-center gap-[9px]  pr-[17px] pl-[15px] py-[9px] w-[fit-content] rounded-xl cursor-pointer"
            >
              <img src={BugReport} alt="Bug Report" className="w-[25px]" />
              Bug Report
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/feedback"
              className="flex items-center gap-[9px]  pr-[17px] pl-[15px] py-[9px] w-[fit-content] rounded-xl cursor-pointer"
            >
              <MdOutlineFeedback
                size="25"
                alt="Bug Report"
                className="w-[25px]"
              />
              Feedback
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/leaderboard"
              className="flex items-center gap-[9px]  pr-[17px] pl-[15px] py-[9px] w-[fit-content] rounded-xl cursor-pointer"
            >
              <img src={Leaderboard} alt="Leaderboard" className="w-[25px]" />
              Leaderboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/alltask"
              className="flex items-center gap-[9px]  pr-[17px] pl-[15px] py-[9px] w-[fit-content] rounded-xl cursor-pointer"
            >
                <FaTasks
                size="20"
                alt="AllTask"
                className="w-[20px]"
              />
              AllTask
            </NavLink>
          </li>
        </ul>
      </aside>
    </>
  );
}
export default memo(Sidebar);
