function HomePage() {
  return (
    <div className=" h-screen w-screen flex flex-col text-white">
      {/* header */}
      <header className="w-full py-[15px] px-[20px] bg-[#0B0F2A] flex justify-between items-center">
        <h2 className="font-bold">Logo</h2>
        <div className="flex items-center gap-[10px]">
          <button className=" bg-gray-400 py-[5px] px-[15px] rounded-xl  ">
            Switch Network
          </button>
          <button className=" bg-gray-400 py-[5px] px-[15px] rounded-xl  ">
            Connect with Google
          </button>
          <button className=" bg-gray-400 py-[5px] px-[15px] rounded-xl  ">
            Connect Wallet
          </button>
        </div>
      </header>

      {/* main content */}
      <div className="flex flex-1 ">
        {/* sidebar */}
        <aside className="px-[20px]  overflow-hidden w-1/4 bg-[#383838] py-6 flex flex-col justify-start">
          <ul>
            <li>
              <a href="#"> Create Token</a>
            </li>
            <li>
              <a href="#">Profile</a>
            </li>

          </ul>
        </aside>
        {/* main content */}
        <main className="flex-1 overflow-y-auto flex flex-col justify-center items-center p-10 bg-white">
          <h2 className="text-2xl font-bold text-center mb-4">
            Create Your Own Token in Minutes
          </h2>
          <p className="text-gray-600 text-center max-w-md mb-6">
            Easily create and launch your own crypto token without writing a
            single line of code — fully customizable, secure, and deployable on
            multiple blockchains like Ethereum, BNB Chain, and more.
          </p>
          <button className="bg-gray-800 text-white px-5 py-2 rounded hover:bg-gray-900">
            Connect Wallet
          </button>{" "}
        </main>
      </div>
    </div>
  );
}
export default HomePage;
