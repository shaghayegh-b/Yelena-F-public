import iconCreatetoken from "../../assets/img/iconCreatetoken.png";
import iconPorofile from "../../assets/img/iconPorofile.png";
import BugReport from "../../assets/img/BugReport.png";
import Leaderboard from "../../assets/img/Leaderboard.png";
import keyboard_arrow_down from "../../assets/img/keyboard_arrow_down.png";
import keyboard_arrow_down_white from "../../assets/img/keyboard_arrow_down_white.png";

function HomePage() {
  return (
    <div className=" h-screen w-screen flex flex-col text-white">
      {/* header */}
      <header className="w-full border-b-[6px] border-b-[#1e1e2e] py-[15px] px-[20px] bg-[#0B0F2A] flex justify-between items-center">
        <h2 className="font-bold">Logo</h2>
        <div className="flex items-center gap-[10px]">
          <button className="flex items-center   text-[#1cd6ce] py-[5px] px-[15px] rounded-xl  ">
            <img src={keyboard_arrow_down} alt="" className="w-[25px]" /> Switch
            Network
          </button>
          <button className="flex items-center  text-[#1cd6ce] border-[1px] border-[#1cd6ce] py-[5px] px-[15px] rounded-xl  ">
            <img src={keyboard_arrow_down} alt="" className="w-[25px]" />
            Connect Wallet
          </button>
          <button className=" bg-[#0875CC] py-[5px] px-[15px] rounded-xl  ">
            Connect with
          </button>
        </div>
      </header>

      {/* main content */}
      <div className="flex flex-1 ">
        {/* sidebar */}
        <aside className="px-[20px]  overflow-hidden w-1/5 bg-[#0B0F2A] py-6 flex flex-col justify-start">
          <ul className="flex flex-col gap-[20px]">
            <li>
              <a href="#" className="flex items-center gap-[9px]">
                {" "}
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
                <img src={Leaderboard} alt="" className="w-[25px]" />{" "}
                Leaderboard
              </a>
            </li>
          </ul>
        </aside>
        {/* main content */}
        <main className="flex-1 overflow-y-auto flex flex-col p-[30px]">
          <h1 className="text-[230%] text-[#1cd6ce] mb-[13px]">
            Comperhensive <br />
            Tokenization <br /> Platform on <br /> Sonic Network
          </h1>
          <p className=" text-left max-w-md mb-[13px]">
            From creation and airdrops to initial <br />
            offerings and swape everythings in <br />
            on place on sonic Network.
          </p>
          <div className="flex gap-[10px]">
            <button className="bg-[#0875CC]  px-5 py-2 rounded hover:bg-gray-900 flex items-center gap-[5px]">
              <img src={keyboard_arrow_down_white} alt="" className="w-[12px]" />Connect Wallet
            </button>
            <button className=" text-[#1cd6ce] px-5 py-2 rounded hover:bg-gray-900">
              Learn More
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
export default HomePage;
