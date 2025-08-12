import iconCreatetoken from "../../assets/img/iconCreatetoken.png";
import iconPorofile from "../../assets/img/iconPorofile.png";
import BugReport from "../../assets/img/BugReport.png";
import Leaderboard from "../../assets/img/Leaderboard.png";
import { MdKeyboardArrowDown } from "react-icons/md";
import Navbar from "../../components/Navbar/Navbar"
function TokenPage() {
  return (
    <div className=" h-screen w-screen flex flex-col text-white">
      {/* header */}
      <Navbar />

      {/* main content */}
      <div className="flex flex-1 ">
        {/* sidebar */}
        <aside className="px-[20px]  overflow-hidden w-1/6 bg-[#0B0F2A] py-6 flex flex-col justify-start">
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
                <img src={Leaderboard} alt="" className="w-[25px]" />{" "}
                Leaderboard
              </a>
            </li>
          </ul>
        </aside>
        {/* main content */}
        <main className="flex-1 overflow-y-auto p-[58px]  flex items-center justify-center">
          <div className="Token flex items-start justify-between gap-[45px] w-full">
            <div className="w-2/5">
              <h2 className="text-[175%] font-bold text-[#1cd6ce]">
                Sonic Token Creator
              </h2>
              <p className=" text-left max-w-md mb-[27px]">
                The perfect tool to create sonic ERC20 tokens. Simple, user
                friendly, and fast.
              </p>
              <form
                action="#"
                className="rounded-xl border-[1px] border-[#43435a] p-[35px] bg-[#181842]  flex flex-col"
              >
                <label htmlFor="" className="mb-[4px]">
                  Name
                </label>
                <input
                  type="text"
                  className="rounded-sm border-[1px] border-[#313143] bg-[#0b0f2a80] mb-[23px] h-[30px]"
                />
                <label htmlFor="" className="mb-[4px]">
                  Symbol
                </label>
                <input
                  type="text"
                  className="rounded-sm border-[1px] border-[#313143] bg-[#0b0f2a80] mb-[23px] h-[30px]"
                />
                <label htmlFor="" className="mb-[4px]">
                  Desimal
                </label>
                <input
                  type="text"
                  className="rounded-sm border-[1px] border-[#313143] bg-[#0b0f2a80] mb-[23px] h-[30px]"
                />
                <label htmlFor="" className="mb-[4px]">
                  Supply
                </label>
                <input
                  type="text"
                  className="rounded-sm border-[1px] border-[#313143] bg-[#0b0f2a80] mb-[23px] h-[30px]"
                />
                <button className="rounded-sm w-[fit-content] m-[20px] self-center bg-[#0875cc] px-[10px] py-[5px] ">
                  Connect Wallet
                </button>
              </form>
            </div>
            <div className=" w-3/5 h-[500px] flex flex-col justify-start ">
              <h2 className="text-[175%] font-bold text-[#1cd6ce]">
                How to use the sonic Token Creator
              </h2>
              <ol className="flex flex-col gap-[35px] justify-center p-[13px] list-decimal m-[10px] text-[#e7e7e7]">
                <li>Connect : Connect your Sonic chain wallet.</li>
                <li>Name : Select a name for your token.</li>
                <li>Symbolize: Choose a Ticker (up to 8 characters).</li>
                <li>Decimals: Determine decimal points (From 1 to 18)</li>
                <li>Quantify: Define your token's total supply.</li>
                <li>
                  Deploy: Click to Create, approve transaction, and token
                  deployment.
                </li>
              </ol>
              <p className=" text-left font-[600] my-[20px]">
                Once the creation process starts, it will only take a few
                seconds!
                <br /> Once complete, you will receive the total supply of your
                token in the connected wallet.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
export default TokenPage;
