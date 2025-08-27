import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";


function LeaderboardPage() {
  return (
    <>
      <div className=" h-screen w-screen flex flex-col text-white">
        {/* Navbar */}
        <Navbar />

        <div className="flex flex-1 ">
          {/* <Sidebar /> */}
          <Sidebar />
          {/* main content */}
          <main className="flex-1  h-[44rem] overflow-y-auto p-[30px] flex flex-col items-center justify-center ">
            <div className="w-[40%] mr-[80px] flex flex-col items-center justify-center">
              <h2>LeaderboardPage</h2>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
export default LeaderboardPage;
