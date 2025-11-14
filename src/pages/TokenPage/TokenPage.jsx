// src/pages/TokenPage.jsx
import { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import { connectWallet } from "../../wallet";
import {
  tokenFactoryAddress,
  tokenFactoryABI,
} from "../../contracts/TokenFactory";
import { ethers } from "ethers";
import { useLogin } from "../../context/LoginProvider/LoginProvider";

function TokenPage() {
  const [walletAddress, setWalletAddress] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [createdTokenAddress, setCreatedTokenAddress] = useState(null);
  const [statusMsg, setStatusMsg] = useState("");
  const { token } = useLogin();

  // اتصال کیف‌پول (دکمه Connect)
  const handleConnect = async (e) => {
    e && e.preventDefault();
    if (!token) {
      alert("اول باید با ایمیل لاگین کنید.");
      return;
    }

    setIsConnecting(true);
    setStatusMsg("");

    const wallet = await connectWallet();
    if (wallet) {
      setWalletAddress(wallet.address);
      setProvider(wallet.provider);
      setSigner(wallet.signer);
      setStatusMsg("کیف‌پول متصل شد.");
    } else {
      setStatusMsg("اتصال به کیف پول انجام نشد.");
    }

    setIsConnecting(false);
  };

  // ارسال تراکنش برای ساخت توکن (زمانی که فرم Create ارسال می‌شود)
  const handleCreateToken = async (e) => {
    e.preventDefault();
    setStatusMsg("");
    setCreatedTokenAddress(null);

    // اعتبارسنجی اولیه
    if (!signer) {
      setStatusMsg("ابتدا کیف‌پول‌تان را متصل کنید.");
      return;
    }

    // خواندن فیلدهای فرم از event.target.elements
    const form = e.target;
    const name = form.name.value.trim();
    const symbol = form.symbol.value.trim();
    const decimalsStr = form.decimals.value.trim();
    const supplyStr = form.supply.value.trim();

    if (!name || !symbol || !decimalsStr || !supplyStr) {
      setStatusMsg("لطفاً همه‌ی فیلدها را تکمیل کنید.");
      return;
    }

    const decimals = parseInt(decimalsStr, 10);
    const supply = parseInt(supplyStr, 10);

    if (isNaN(decimals) || isNaN(supply)) {
      setStatusMsg("Decimals و Supply باید عدد باشند.");
      return;
    }

    // شروع ساخت توکن
    try {
      setIsCreating(true);
      setStatusMsg("در حال ارسال تراکنش ساخت توکن...");

      const factoryContract = new ethers.Contract(
        tokenFactoryAddress,
        tokenFactoryABI,
        signer
      );

      // فراخوانی متد createToken در فکتوری
      const tx = await factoryContract.createToken(
        name,
        symbol,
        decimals,
        supply
      );
      setStatusMsg("تراکنش ارسال شد، لطفاً منتظر تایید بمانید...");
      const receipt = await tx.wait();

      // پیدا کردن آدرس توکن از لاگ‌های receipt با استفاده از interface قرارداد
      let tokenAddress = null;
      for (const log of receipt.logs) {
        try {
          const parsed = factoryContract.interface.parseLog(log);
          if (parsed && parsed.name === "TokenCreated") {
            // event TokenCreated(address indexed creator, address tokenAddress);
            tokenAddress = parsed.args.tokenAddress;
            break;
          }
        } catch (err) {
          // اگر لاگ مربوط به قرارداد ما نبود، parseLog پرتاب می‌کند — آن را نادیده می‌گیریم
        }
      }

      if (!tokenAddress) {
        // راه‌حل جایگزین: بررسی رویدادها از طریق provider (اگر لازم شد)
        setStatusMsg(
          "توکن ساخته شد اما نتوانستم آدرسش را از لاگ‌ها استخراج کنم."
        );
        setIsCreating(false);
        return;
      }

      setCreatedTokenAddress(tokenAddress);
      form.reset();

      setStatusMsg(`توکن با موفقیت ساخته شد: ${tokenAddress}`);

      // افزودن توکن به MetaMask به صورت خودکار
      try {
        await window.ethereum.request({
          method: "wallet_watchAsset",
          params: {
            type: "ERC20",
            options: {
              address: tokenAddress,
              symbol: symbol,
              decimals: decimals,
              // image: "https://your.site/token.png" // اختیاری
            },
          },
        });
        setStatusMsg((s) => s + " — توکن به MetaMask اضافه شد.");
      } catch (watchErr) {
        // اگر کاربر اضافه کردن را رد کرد یا خطایی بود، فقط اطلاع می‌دهیم
        console.warn("wallet_watchAsset error:", watchErr);
        setStatusMsg(
          (s) =>
            s +
            " — افزودن خودکار به MetaMask انجام نشد (کاربر ممکن است رد کرده باشد)."
        );
      }
    } catch (err) {
      console.error("Error creating token:", err);
      setStatusMsg("خطا در ساخت توکن: " + (err?.message || err));
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col text-white">
      {/* Navbar */}
      <Navbar />
      {/* main content */}
      <div className="flex flex-1 h-[calc(100vh-180px)] ">
        {/* Sidebar */}
        <Sidebar />

        {/* TokenPage */}
        <main className="flex-1 overflow-y-auto p-[30px]">
          <div className="Token flex items-start justify-between gap-[45px] w-full">
            {/* فرم ساخت توکن */}
            <div className="w-2/5">
              <h2 className="text-[175%] font-bold text-[#1cd6ce]">
                Sonic Token Creator
              </h2>
              <p className="text-left max-w-md mb-[27px]">
                The perfect tool to create sonic ERC20 tokens. Simple, user
                friendly, and fast.
              </p>

              {/* فرم اصلی: submit => ساخت توکن */}
              <form
                onSubmit={handleCreateToken}
                className="rounded-xl border-[1px] border-[#43435a] p-[35px] bg-[#181842] flex flex-col"
              >
                <label className="mb-[4px]">Name</label>
                <input
                  name="name"
                  type="text"
                  className="rounded-sm border-[1px] border-[#313143] bg-[#0b0f2a80] mb-[23px] h-[30px]"
                />

                <label className="mb-[4px]">Symbol</label>
                <input
                  name="symbol"
                  type="text"
                  maxLength={8}
                  className="rounded-sm border-[1px] border-[#313143] bg-[#0b0f2a80] mb-[23px] h-[30px]"
                />

                <label className="mb-[4px]">Decimals</label>
                <input
                  name="decimals"
                  type="number"
                  min={0}
                  max={18}
                  defaultValue={18}
                  className="rounded-sm border-[1px] border-[#313143] bg-[#0b0f2a80] mb-[23px] h-[30px]"
                />

                <label className="mb-[4px]">Supply</label>
                <input
                  name="supply"
                  type="number"
                  min={1}
                  defaultValue={1000000}
                  className="rounded-sm border-[1px] border-[#313143] bg-[#0b0f2a80] mb-[23px] h-[30px]"
                />

                <div className="flex items-center justify-center gap-4 mt-2">
                  {/* دکمه‌ی اتصال کیف‌پول */}
                  <button
                    type="button"
                    onClick={token ? handleConnect : undefined}
                    disabled={isConnecting || !token}
                    className={`rounded-sm w-fit self-center bg-[#0875cc]  py-[5px] ${
                      !token ? "opacity-50 cursor-not-allowed px-[8px]" : "px-[10px]"
                    }`}
                  >
                    {!token
                      ? "You must log in first!"
                      : isConnecting
                      ? "Connecting..."
                      : walletAddress
                      ? "Wallet Connected ✅"
                      : "Connect Wallet"}
                  </button>

                  {/* دکمه‌ی ساخت توکن */}
                  <button
                    type="submit"
                    disabled={isCreating || !walletAddress || !token}
                    className={`rounded-sm bg-[#1db954] px-[10px] py-[5px] ${
                      !walletAddress || !token
                        ? "opacity-50 cursor-not-allowed"
                        : ""
                    }`}
                  >
                    {isCreating ? "در حال ساخت..." : "Create Token"}
                  </button>
                </div>

                {/* نمایش آدرس کیف‌پول */}
                {walletAddress && (
                  <p className="text-center text-green-400 text-sm mt-2 break-all">
                    {walletAddress}
                  </p>
                )}

                {/* نمایش آدرس توکن ساخته‌شده */}
                {createdTokenAddress && (
                  <p className="text-center text-yellow-300 text-sm mt-3 break-all">
                    Token Address: {createdTokenAddress}
                  </p>
                )}

                {/* پیام وضعیت */}
                {statusMsg && (
                  <p className="text-center text-gray-300 text-sm mt-3 break-words">
                    {statusMsg}
                  </p>
                )}
              </form>
            </div>

            {/* توضیحات سمت راست */}
            <div className="w-3/5 h-[500px] flex flex-col justify-start">
              <h2 className="text-[175%] font-bold text-[#1cd6ce]">
                How to use the Sonic Token Creator
              </h2>
              <ol className="flex flex-col gap-[35px] justify-center p-[13px] list-decimal m-[10px] text-[#e7e7e7]">
                <li>Connect : Connect your Sonic chain wallet.</li>
                <li>Name : Select a name for your token.</li>
                <li>Symbolize : Choose a Ticker (up to 8 characters).</li>
                <li>Decimals : Determine decimal points (From 1 to 18).</li>
                <li>Quantify : Define your token's total supply.</li>
                <li>
                  Deploy : Click to Create, approve transaction, and token
                  deployment.
                </li>
              </ol>
              <p className="text-left font-[600] my-[20px]">
                Once the creation process starts, it will only take a few
                seconds! <br /> Once complete, you will receive the total supply
                of your token in the connected wallet.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default TokenPage;
