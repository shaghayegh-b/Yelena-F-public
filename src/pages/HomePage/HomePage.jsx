import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

function HomePage() {
  return (
    <div className=" h-screen w-screen flex flex-col text-white">
      {/* header */}
      <Navbar />
      {/* main content */}
      <div className="flex flex-1 ">
        {/* sidebar */}
        <Sidebar />
        {/* HomePage */}
        <main className="flex-1 h-[44rem] overflow-y-auto p-[30px]  flex items-center justify-center">
          <div className=" flex items-center justify-center w-full">
            <div className="w-[37%] flex flex-col items-baseline justify-center">
              <h1 className="text-[275%] text-[#1cd6ce] mb-[13px]">
                Comperhensive <br />
                Tokenization <br /> Platform on <br /> Sonic Network
              </h1>
              <p className=" text-left max-w-md mb-[13px]">
                From creation and airdrops to initial <br />
                offerings and swape everythings in <br />
                on place on sonic Network.
              </p>
              <div className="flex gap-[10px]">
                <button className="bg-[#0875CC]  px-5 py-2 rounded-sm hover:bg-gray-900 flex items-center gap-[5px]">
                  Get Started
                </button>
                <button className=" text-[#1cd6ce] px-5 py-2 rounded-xl hover:bg-gray-900">
                  Learn More
                </button>
              </div>
            </div>
            <div className="w-[60%]"></div>
          </div>
        </main>
      </div>
    </div>
  );
}
export default HomePage;
