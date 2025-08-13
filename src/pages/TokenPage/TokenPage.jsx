import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

function TokenPage() {
  return (
    <div className=" h-screen w-screen flex flex-col text-white">
      {/* Navbar */}
      <Navbar />
      {/* main content */}
      <div className="flex flex-1 ">
        {/* sidebar */}
        <Sidebar />
        {/* TokenPage */}
        <main className="flex-1  h-[44rem] overflow-y-auto p-[58px]  flex items-center justify-center">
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
