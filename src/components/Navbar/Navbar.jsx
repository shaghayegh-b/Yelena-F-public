import { memo } from "react"

function Navbar() {
    return(
        <>
         <header className="Navbar w-full border-b-[.5px] border-b-[#51555c] py-[15px] px-[20px] bg-[#0B0F2A] flex justify-between items-center">
        <h2 className="font-bold">Logo</h2>
        <div className="flex items-center gap-[10px]">
          <button className="flex items-center   text-[#1cd6ce] py-[5px] px-[15px] rounded-xl  ">
            Switch Network
          </button>
          <button className="flex items-center  text-[#1cd6ce] border-[1px] border-[#2b5553] py-[4px] px-[14px] rounded-sm  ">
            Connect with Google
          </button>
          <button className=" bg-[#0875CC] py-[5px] px-[15px] rounded-sm  ">
            Connect Wallet
          </button>
        </div>
      </header>
      </>
    )

}
export default memo(Navbar)
