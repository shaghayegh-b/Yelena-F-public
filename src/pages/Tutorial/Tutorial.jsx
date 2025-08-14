import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

import { SlArrowDown, SlArrowUp } from "react-icons/sl";
import browser1 from "../../assets/img tutorial/browser1.png";
import chrome2 from "../../assets/img tutorial/chrome2.png";
import chrome3 from "../../assets/img tutorial/chrome3.png";
import chrome4 from "../../assets/img tutorial/chrome4.png";
import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";

function Tutorial() {
  const [chrome, setChrome] = useState(true);
  const [Firefox, setFirefox] = useState(false);
  const { subMenu } = useParams();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [subMenu]);

  return (
    <div className=" h-screen w-screen flex flex-col text-white">
      {/* Navbar */}
      <Navbar />
      {/* main content */}
      <div className="flex flex-1 ">
        {/* Sidebar */}
        <Sidebar />
        {/* Tutorial */}
        <main className="Tutorial flex-1 h-[44rem] overflow-y-auto p-[30px]  flex items-center justify-center">
          {subMenu == "Add Metamask" && (
            <div className="w-[55%] h-full mr-[80px] ">
              <h1 className="text-[175%] text-[#1cd6ce] my-[23px]">
                How to install MetaMask:
              </h1>
              <div className="bg-[#162447] w-full rounded-sm p-[10px] flex gap-[9px] my-[20px] ">
                <button
                  className={`flex-1 py-[9px] px-[10px] rounded-sm ${
                    chrome ? "bg-[#0B0F2A] text-[#1cd6ce]" : ""
                  }`}
                >
                  Chorome
                </button>
                <button
                  className={`flex-1 py-[9px] px-[10px] rounded-sm ${
                    Firefox ? "bg-[#0B0F2A] text-[#1cd6ce]" : ""
                  }`}
                >
                  Firefox
                </button>
              </div>

              <div className="w-full p-[25px] rounded-sm border-[#313143] bg-[#0b0f2a80] flex flex-col gap-[10px] ">
                {/* Chrome */}
                <div className="mb-[4px]">
                  <div
                    onClick={() => setChrome(!chrome)}
                    className="flex justify-between items-center p-[4px]"
                  >
                    <span className="text-[120%]">Chrome</span>{" "}
                    <span
                      className={`${
                        chrome ? "rotate-[180deg] " : ""
                      } duration-400 ease-in-out`}
                    >
                      <SlArrowDown />
                    </span>
                  </div>
                  <div
                    className={` flex-col gap-[10px] p-[4px] py-[30px]
                    ${chrome ? "flex" : "hidden"}`}
                  >
                    <p>
                      Visit
                      <a href="https://metamask.io/">https://metamask.io/</a>
                    </p>
                    <p className="">Hit "Download" in the menu bar.</p>
                    <img src={browser1} alt="" />
                    <p className="">
                      Click “Install MetaMask for Chrome”.You will be directed
                      to the Chrome Web Store.
                    </p>
                    <p className="">Click “Add to Chrome”.</p>
                    <img src={chrome2} alt="" />
                    <p>On the pop up, click “Add extension”.</p>
                    <img src={chrome3} alt="" />
                    <p>
                      After adding MetaMask Extension, MetaMask will
                      automatically open. You can also make sure it's easily
                      accessible in your toolbar by clicking the jigsaw icon in
                      the top-right of the screen, and hitting the pin icon.
                    </p>
                    <img src={chrome4} alt="" />
                  </div>
                </div>

                {/* Firefox */}
                <div className="mb-[4px]">
                  <div
                    onClick={() => setFirefox(!Firefox)}
                    className="flex justify-between items-center p-[4px]"
                  >
                    <span className="text-[120%]">Firefox</span>
                    <span
                      className={`${
                        Firefox ? "rotate-[180deg] " : ""
                      } duration-400 ease-in-out`}
                    >
                      <SlArrowDown />
                    </span>
                  </div>
                  <div
                    className={` flex-col gap-[10px] p-[4px]  py-[30px]
                    ${Firefox ? "flex" : "hidden"}`}
                  >
                    <p>
                      Visit
                      <a href="https://metamask.io/">https://metamask.io/</a>
                    </p>
                    <p className="">Hit "Download" in the menu bar.</p>
                    <img src={browser1} alt="" />
                    <p className="">
                      Click “Install MetaMask for Chrome”.You will be directed
                      to the Chrome Web Store.
                    </p>
                    <p className="">Click “Add to Chrome”.</p>
                    <img src={chrome2} alt="" />
                    <p>On the pop up, click “Add extension”.</p>
                    <img src={chrome3} alt="" />
                    <p>
                      After adding MetaMask Extension, MetaMask will
                      automatically open. You can also make sure it's easily
                      accessible in your toolbar by clicking the jigsaw icon in
                      the top-right of the screen, and hitting the pin icon.
                    </p>
                    <img src={chrome4} alt="" />
                  </div>
                </div>
              </div>
            </div>
          )}
          {subMenu == "Create Wallet" && <p>Create Wallet</p>}
          {subMenu == "Add Sonic" && <p>Add Sonic</p>}
          {subMenu == "Change Chain" && <p>Change Chain</p>}
          {subMenu == "Connect Wallet" && <p>Connect Wallet</p>}
          {subMenu == "Create Token" && <p>Create Token</p>}
          {subMenu == "Airdrop" && <p>Airdrop</p>}
          {subMenu == "Points" && <p>Points</p>}
          {subMenu == "Bug Report" && <p>Bug Report</p>}
          {!subMenu && <p>select a tutorial from the sidebare</p>}
        </main>
      </div>
    </div>
  );
}
export default Tutorial;
