import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

// Add Metamask
import browser1 from "../../assets/img tutorial/browser1.png";
import chrome2 from "../../assets/img tutorial/chrome2.png";
import chrome3 from "../../assets/img tutorial/chrome3.png";
import chrome4 from "../../assets/img tutorial/chrome4.png";
// Create Wallet
import step1 from "../../assets/img tutorial/step1.png";
import step2 from "../../assets/img tutorial/step2.png";
import step31 from "../../assets/img tutorial/step3-1.png";
import step32 from "../../assets/img tutorial/step3-2.png";
import step4 from "../../assets/img tutorial/step4.png";
// Add Sonic
import FactChecked from "../../assets/img tutorial/IconFactChecked.png";
import Disclaimer from "../../assets/img tutorial/Disclaimer.png";
import { FaStar } from "react-icons/fa";
import SonicMetaMask from "../../assets/img tutorial/SonicMetaMask.webp";
import { MdKeyboardArrowDown } from "react-icons/md";

// Change Chain
import ChangeChain1 from "../../assets/img tutorial/ChangeChain1.png";
import ChangeChain2 from "../../assets/img tutorial/ChangeChain2.png";
import ChangeChain3 from "../../assets/img tutorial/ChangeChain3.png";

function Tutorial() {
  const [chrome, setChrome] = useState(true);
  const [Firefox, setFirefox] = useState(false);
  const { subMenu } = useParams();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [subMenu]);

  // s BugReport
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
  });
  const categories = ["1", "2", "3", "4", "5"];
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("اطلاعات فرم:", formData);
  };
  // e BugReport

  return (
    <div className=" h-screen w-screen flex flex-col text-white">
      {/* Navbar */}
      <Navbar />
      {/* main content */}
      <div className="flex flex-1 h-[calc(100vh-64px)] ">
        {/* Sidebar */}
        <Sidebar />
        {/* Tutorial */}
        <main className="Tutorial flex-1 overflow-y-auto p-[30px]">
          {subMenu == "Add Metamask" && (
            <div className="  flex items-center justify-center">
              <div className="w-[55%] h-full mr-[80px] ">
                <h1 className="text-[175%] text-[#1cd6ce] my-[23px]">
                  How to install MetaMask:
                </h1>
                <div className="bg-[#162447] w-full rounded-sm p-[10px] flex gap-[9px] my-[20px] ">
                  <button
                    onClick={() => {
                      setChrome(true);
                      setFirefox(false);
                    }}
                    className={`flex-1 py-[9px] px-[10px] rounded-sm ${
                      chrome ? "bg-[#0B0F2A] text-[#1cd6ce]" : ""
                    }`}
                  >
                    Chorome
                  </button>
                  <button
                    onClick={() => {
                      setChrome(false);
                      setFirefox(true);
                    }}
                    className={`flex-1 py-[9px] px-[10px] rounded-sm ${
                      Firefox ? "bg-[#0B0F2A] text-[#1cd6ce]" : ""
                    }`}
                  >
                    Firefox
                  </button>
                </div>

                <div className="w-full p-[25px] rounded-sm border-[#313143] bg-[#0b0f2a80] flex flex-col gap-[10px] ">
                  {/* Chrome */}
                  {chrome && (
                    <div className="mb-[4px]">
                      <h3 className="text-[120%] p-[4px]">Chrome</h3>
                      <div
                        className={` flex-col gap-[10px] p-[4px] py-[30px]
                    ${chrome ? "flex" : "hidden"}`}
                      >
                        <p>
                          Visit
                          <a href="https://metamask.io/">
                            https://metamask.io/
                          </a>
                        </p>
                        <p className="">Hit "Download" in the menu bar.</p>
                        <div className="h-[300px] m-auto">
                          <img src={browser1} alt="" className="h-full" />
                        </div>
                        <p className="">
                          Click “Install MetaMask for Chrome”.You will be
                          directed to the Chrome Web Store.
                        </p>
                        <p className="">Click “Add to Chrome”.</p>
                        <div className="h-[300px] m-auto">
                          <img src={chrome2} alt="" className="h-full" />
                        </div>
                        <p>On the pop up, click “Add extension”.</p>
                        <div className="h-[300px] m-auto">
                          <img src={chrome3} alt="" className="h-full" />
                        </div>
                        <p>
                          After adding MetaMask Extension, MetaMask will
                          automatically open. You can also make sure it's easily
                          accessible in your toolbar by clicking the jigsaw icon
                          in the top-right of the screen, and hitting the pin
                          icon.
                        </p>
                        <div className="h-[300px] m-auto">
                          <img src={chrome4} alt="" className="h-full" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Firefox */}
                  {Firefox && (
                    <div className="mb-[4px]">
                      <h3 className="text-[120%] p-[4px]">Firefox</h3>
                      <div
                        className={` flex-col gap-[10px] p-[4px]  py-[30px]
                    ${Firefox ? "flex" : "hidden"}`}
                      >
                        <p>
                          Visit
                          <a href="https://metamask.io/">
                            https://metamask.io/
                          </a>
                        </p>
                        <p className="">Hit "Download" in the menu bar.</p>
                        <div className="h-[300px] m-auto">
                          <img src={browser1} alt="" className="h-full" />
                        </div>
                        <p className="">
                          Click “Install MetaMask for Chrome”.You will be
                          directed to the Chrome Web Store.
                        </p>
                        <p className="">Click “Add to Chrome”.</p>
                        <div className="h-[300px] m-auto">
                          <img src={chrome2} alt="" className="h-full" />
                        </div>
                        <p>On the pop up, click “Add extension”.</p>
                        <div className="h-[300px] m-auto">
                          <img src={chrome3} alt="" className="h-full" />
                        </div>{" "}
                        <p>
                          After adding MetaMask Extension, MetaMask will
                          automatically open. You can also make sure it's easily
                          accessible in your toolbar by clicking the jigsaw icon
                          in the top-right of the screen, and hitting the pin
                          icon.
                        </p>
                        <div className="h-[300px] m-auto">
                          <img src={chrome4} alt="" className="h-full" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          {subMenu == "Create Wallet" && (
            <div className="px-[30px] flex justify-center items-center">
              {/* step1 */}
              <div className="w-[90%] h-full  flex flex-col gap-[10px] ">
                <h2 className="text-[145%] text-[#1cd6ce]">
                  Step 1: Get Start
                </h2>
                <p className="">
                  Click “Create a new wallet” → Scroll down to read all Metamask
                  Terms & Condition then click “I agree“
                </p>
                 <div className="w-[750px] h-[450px]">
                  <img src={step1} alt="" className="h-full" />
                </div>
                {/* step2 */}
                <h2 className="text-[145%] text-[#1cd6ce] mt-[38px]">
                  Step 2: Create A Password
                </h2>
                <p className="">
                  Enter your password for your Metamask wallet. Please keep in
                  mind that the password must be a minimum of 8 characters in
                  length.
                </p>
                <p>
                  Don’t forget to tick the checkbox before clicking the “Create
                  a new wallet” button
                </p>
                 <div className="w-[750px] h-[450px]">
                  <img src={step2} alt="" className="h-full" />
                </div>
                {/* step3 */}
                <h2 className="text-[145%] text-[#1cd6ce] mt-[38px]">
                  Step 3: Save Your Recovery Phrase{" "}
                </h2>
                <p className="">
                  Afterward, Metamask will recommend that you view and store
                  your Secret Recovery Phrase. This is crucial for recovering
                  your wallet if you become locked out of the application or
                  switch to a new device. Therefore, it is important to
                  carefully write down these phrases and store them securely.{" "}
                </p>
                <p>
                  Click “Secure my wallet” → Click “Reveal Secret Recovery
                  Phrase”
                </p>
                 <div className="w-[750px] h-[450px]">
                  <img src={step31} alt="" className="h-full" />
                </div>
                <p>
                  Write down your Secret Recovery Phrase → Tap “Next” → Fill in
                  all the required fields to enable the Confirm button then tap
                  it.
                </p>
                 <div className="w-[750px] h-[450px]">
                  <img src={step32} alt="" className="h-full" />
                </div>

                {/* step4 */}
                <h2 className="text-[145%] text-[#1cd6ce] mt-[38px]">
                  Step 4: Metamask Wallet Creation Completed{" "}
                </h2>
                <p className="">
                  Congratulations on successfully creating your wallet! Click
                  “Got it” then “Next” and you will be able to view your wallet.{" "}
                </p>
                <div className="h-[300px]">
                  <img src={step4} alt="" className="h-full" />
                </div>
                <p>
                  Before you can start acquiring GOGA NFTs, you need to connect
                  your wallet to the GOGA Marketplace. Please follow the
                  instructions provided here: How To Connect Your Wallet To GOGA
                  Marketplace
                </p>
              </div>
            </div>
          )}
          {subMenu == "Add Sonic" && (
            <div className="px-[30px]">
              <div className=" h-full flex flex-col gap-[25px] ">
                <h2 className="text-[175%] font-bold text-[#1cd6ce]">
                  How to Add Sonic to MetaMask
                </h2>
                {/* profile */}
                <div className="flex justify-between items-center">
                  <div className="flex  gap-[7px] items-center">
                    <div className="rounded-full w-[40px] h-[40px] bg-[#D9D9D9] "></div>
                    <h3 className="flex flex-col gap-[2px]">
                      <span className="font-[600]">Written by Emily Shin</span>
                      <span>Head of Research</span>
                    </h3>
                  </div>
                  <div className="flex  gap-[12px] items-center">
                    <h4>Updated:December 10, 2024</h4>
                    <h4 className="flex items-center gap-[4px]">
                      <img src={FactChecked} alt="" />
                      Fact Checked
                    </h4>
                    <h4 className="flex items-center gap-[4px]">
                      {" "}
                      <img src={Disclaimer} alt="" />
                      Disclaimer
                    </h4>
                  </div>
                </div>
                {/* Brief explanation */}
                <div className="rounded-xl w-[98%] border-[#d9d9d978] border-[1px]  bg-[#162447] p-[24px] flex flex-col gap-[20px]">
                  <p>
                    <span className="font-bold">Summary</span>: Sonic, a
                    high-performance EVM-compatible layer-1 blockchain, can be
                    added to MetaMask via ChainList or by manually configuring
                    its network settings.
                  </p>
                  <p>
                    As the next evolution of Fantom Opera, Sonic delivers
                    ultra-fast transactions, low fees, and scalable
                    infrastructure for DeFi, NFTs, and staking applications.
                  </p>
                </div>
                {/* Chainlist */}
                <div className="Chainlist rounded-xl w-[98%] border-[#d9d9d978] border-[1px]  bg-[#162447] p-[24px] flex flex-col gap-[10px]">
                  <div className="flex justify-between items-center">
                    <h4>Chainlist</h4>
                    <div className="flex gap-[10px] items-center">
                      <span className="flex gap-[3px] items-baseline px-[8px] py-[6px] rounded-2xl border-[#d9d9d9] border-[1px] ">
                        <FaStar size={13} color="#fec60f" /> 5.0
                      </span>
                      <button className=" rounded-xl bg-[#0875CC] text-[90%] px-[10px] py-[8px] flex gap-[3px] items-center">
                        website <MdKeyboardArrowDown size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between text-[85%] pb-[10px] pr-[30px] text-[#D9D9D9]">
                    <h6>ChainList Overview</h6>
                    <h6>by Datawallet Team</h6>
                  </div>
                  <p>
                    ChainList is the most trusted aggregator of EVM-based Layer
                    1 and 2 networks. It allows users to instantly connect their
                    MetaMask to verified Chain and Network IDs, ensuring a safe
                    connection.
                  </p>
                  <div className=" flex gap-[10px] justify-between pt-[10px] text-[#D9D9D9] pr-[120px]">
                    <div className="flexflex">
                      <p>Supported Networks</p>
                      <p className="border-l-[3px] border-[#D9D9D9] px-[5px]">
                        100+ Layer 1 and Layer 2 chains
                      </p>
                    </div>
                    <div className="flexflex">
                      <p>Development Team</p>
                      <p className="border-l-[3px] border-[#D9D9D9] px-[5px]">
                        Built by the Defillama team
                      </p>
                    </div>
                    <div className="flexflex">
                      <p>Compatible Wallets</p>
                      <p className="border-l-[3px] border-[#D9D9D9] px-[5px]">
                        MetaMask only
                      </p>
                    </div>
                  </div>
                </div>
                {/* Add Sonic to MetaMask */}
                <div>
                  <div>
                    <h3 className="text-[125%] font-bold pt-[24px] pb-[15px] text-[#1cd6ce]">
                      Can I Add Sonic to MetaMask?
                    </h3>
                    <p>
                      Yes, Sonic can be added to MetaMask. As the successor to
                      the Fantom Opera layer-1, Sonic delivers faster speeds,
                      lower costs, and enhanced scalability. Enter Sonic’s RPC
                      URL, chain ID, and network details to access its advanced
                      infrastructure and Ethereum-compatible ecosystem.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[125%] font-bold pt-[24px] pb-[15px] text-[#1cd6ce]">
                      How to Add Sonic to MetaMask?
                    </h3>
                    <p>
                      Adding Sonic to MetaMask is simple, thanks to its EVM
                      compatibility. ChainList simplifies the process by
                      providing verified network details for EVM chains,
                      enabling quick integration.
                    </p>
                  </div>
                  <div>
                    <h4 className="mt-[37px]">
                      Here are the steps to add Sonic:
                    </h4>
                    <ol className="  font-[600] p-[13px]  m-[10px] mt-[4px] pt-[4px] list-decimal text-[#e7e7e7]">
                      <li>
                        Go to ChainList: Open the ChainList website and connect
                        your MetaMask wallet.
                      </li>
                      <li>
                        Search for Sonic: Type "Sonic" in the search bar to find
                        its network details.
                        <li>
                          Add the Network: Select Sonic and click "Add to
                          MetaMask."
                        </li>
                        <li>
                          Confirm in MetaMask: Approve the connection to
                          complete the setup
                        </li>
                      </li>
                    </ol>
                    <img src={SonicMetaMask} alt="" />
                  </div>
                  <div>
                    <h3 className="text-[125%] font-bold pt-[24px] pb-[15px] text-[#1cd6ce]">
                      Sonic RPC and Chain ID
                    </h3>
                    <h5>
                      To manually add Sonic to MetaMask, use the following
                      network details. Always confirm these settings with
                      official Sonic documentation for accuracy:
                    </h5>

                    <ol className="p-[13px] list-disc m-[10px] text-[#e7e7e7]">
                      <li>
                        <span> Network Name:</span>Sonic Mainnet{" "}
                      </li>
                      <li>
                        <span>RPC URL:</span>https://rpc.soniclabs.com{" "}
                      </li>
                      <li>
                        <span>Chain ID:</span>146
                      </li>
                      <li>
                        <span>Currency Symbol:</span>S
                      </li>
                      <li>
                        <span>Block Explorer URL:</span>
                        https://explorer.soniclabs.com
                      </li>
                    </ol>
                    <p>
                      This setup provides access to Sonic's fast transactions,
                      low costs, and its expanding ecosystem of dApps. Always
                      verify these settings with Sonic's official documentation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
          {subMenu == "Change Chain" && (
            <div className="px-[30px]">
              <div className="w-[100%] h-full flex flex-col justify-center items-center gap-[25px] ">
                <h2 className="text-[175%]  font-bold text-[#1cd6ce]">
                  Follow the images below to switch to the Sonic network
                </h2>
                <div className="flex items-center gap-[20px]">
                  <img src={ChangeChain1} alt="" className="w-1/3  h-[300px] m-auto" />
                  <img src={ChangeChain2} alt="" className="w-1/3  h-[300px] m-auto" />
                  <img src={ChangeChain3} alt="" className="w-1/3  h-[300px] m-auto" />
                </div>
              </div>
            </div>
          )}
          {subMenu == "Connect Wallet" && <p>Connect Wallet</p>}
          {subMenu == "Create Token" && <p>Create Token</p>}
          {subMenu == "Airdrop" && <p>Airdrop</p>}
          {subMenu == "Points" && <p>Points</p>}
          {subMenu == "Bug Report" && (
            <div className="px-[30px] flex items-center justify-center">
              <div className="w-[55%] h-full flex flex-col items-center  gap-[20px] ">
                <h2 className="text-[185%] font-bold text-[#1cd6ce] mb-[8px]">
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
            </div>
          )}
          {!subMenu && <p>select a tutorial from the sidebare</p>}
        </main>
      </div>
    </div>
  );
}
export default Tutorial;
