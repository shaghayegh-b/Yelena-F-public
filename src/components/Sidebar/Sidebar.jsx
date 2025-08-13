import { memo, useState } from "react";
import iconCreatetoken from "../../assets/IconSidebar/iconCreatetoken.png";
import iconPorofile from "../../assets/IconSidebar/iconPorofile.png";
import Tutorial from "../../assets/IconSidebar/Tutorial.png";
import BugReport from "../../assets/IconSidebar/BugReport.png";
import Leaderboard from "../../assets/IconSidebar/Leaderboard.png";
import { MdKeyboardArrowDown } from "react-icons/md";

import AddMetamask from "../../assets/IconSidebar/AddMetamask.png";
import CreateWallet from "../../assets/IconSidebar/CreateWallet.png";
import AddSonic from "../../assets/IconSidebar/AddSonic.png";
import ChangeChain from "../../assets/IconSidebar/ChangeChain.png";
import ConnectWallet from "../../assets/IconSidebar/ConnectWallet.png";
import CreateToken from "../../assets/IconSidebar/CreateToken.png";
import Airdrop from "../../assets/IconSidebar/Airdrop.png";
import Points from "../../assets/IconSidebar/Points.png";
import BugReportchild from "../../assets/IconSidebar/BugReportchild.png";

function Sidebar() {
  const [tutorial, setTutorial] = useState(false);
  return (
    <>
      <aside className="Sidebar px-[20px]  overflow-hidden  w-1/6 bg-[#0B0F2A] py-6 flex flex-col justify-start">
        <ul className="flex flex-col gap-[20px] overflow-y-auto max-h-[auto]">
          <li className=" pr-[25px] pl-[20px] py-[12px] w-[fit-content]">
            <a href="#" className="flex items-center gap-[9px]">
              <img
                src={iconCreatetoken}
                alt="Create Token"
                className="w-[25px]"
              />{" "}
              Create Token
            </a>
          </li>
          <li className=" pr-[25px] pl-[20px] py-[12px] w-[fit-content]">
            <a href="#" className="flex items-center gap-[9px]">
              <img src={iconPorofile} alt=" Profile" className="w-[25px]" />{" "}
              Profile
            </a>
          </li>
          {/* Tutorial with toggle */}
          <li
            className={` pr-[25px] pl-[20px] py-[12px] w-[fit-content] flex items-center gap-[9px] cursor-pointer rounded-xl ${
              tutorial ? " bg-[#0875CC]" : ""
            } `}
            onClick={() => setTutorial(!tutorial)}
          >
            <img src={Tutorial} alt="Tutorial" className="w-[25px]" />
            Tutorial
          </li>
          {/* Tutorial Submenu */}
          <ul className={`flex flex-col gap-[15px] pl-[8px] overflow-hidden  transition-[max-height] duration-1000 ease-in-out
          ${tutorial ? "max-h-[30rem]" : "max-h-0 gap-0 py-0 my-[-14px]"}`}>
            {[
              { icon: AddMetamask, text: "Add Metamask" },
              { icon: CreateWallet, text: "Create Wallet", active: true },
              { icon: AddSonic, text: "Add Sonic" },
              { icon: ChangeChain, text: "Change Chain" },
              { icon: ConnectWallet, text: "Connect Wallet" },
              { icon: CreateToken, text: "Create Token" },
              { icon: Airdrop, text: "Airdrop" },
              { icon: Points, text: "Points" },
              { icon: BugReportchild, text: "Bug Report" }
            ].map(({ icon, text, active }, idx) => (
              <li
                key={idx}
                className={`text-[90%] flex items-center gap-[9px] pr-[15px] pl-[13px] py-[8px] rounded-xl hover:bg-[#272e59] w-[fit-content] ${
                  active ? "bg-[#0875CC] opacity-70" : ""
                }`}
              >
                <img src={icon} alt={text} className="w-[20px]" />
                {text}
              </li>
            ))}
          </ul>



          <li className=" pr-[25px] pl-[20px] py-[12px] w-[fit-content]">
            <a href="#" className="flex items-center gap-[9px]">
              <img src={BugReport} alt="Bug Report" className="w-[25px]" /> Bug Report
            </a>
          </li>
          <li className=" pr-[25px] pl-[20px] py-[12px] w-[fit-content]">
            <a href="#" className="flex items-center gap-[9px]">
              <img src={Leaderboard} alt="Leaderboard" className="w-[25px]" />
              Leaderboard
            </a>
          </li>
        </ul>
      </aside>
    </>
  );
}
export default memo(Sidebar);
