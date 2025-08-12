import { memo } from "react"
import IconGoogle from "../../assets/IconNavbar/googleicon.png"
function Navbar() {
    return(
        <>
         <header className="Navbar w-full border-b-[.5px] border-b-[#51555c] py-[15px] px-[20px] bg-[#0B0F2A] flex justify-between items-center">
        <h2 className="font-bold">Logo</h2>
        <div className="flex items-center gap-[10px]">
          <button className="flex items-center   text-[#1cd6ce] py-[5px] px-[15px] rounded-xl  ">
            Sonic Network
          </button>
          <button className="flex items-center gap-[7px] bg-[#6C63FF] py-[6px] px-[16px] rounded-sm  ">
            <img src={IconGoogle} alt="IconGoogle" className="w-[15px]" />Connect with Google
          </button>
          <button className=" bg-[#0875CC] py-[6px] px-[15px] rounded-sm  ">
            Connect Wallet
          </button>
        </div>
      </header>
      </>
    )

}
export default memo(Navbar)
