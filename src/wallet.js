// src/wallet.js
import { ethers } from "ethers";
import { sonicTestnet } from "./utils/networks.js";

export async function connectWallet() {
  if (typeof window.ethereum === 'undefined') {
    alert('MetaMask نصب نیست!');
    return null;
  }

  try {
    // اتصال به متامسک
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    const address = accounts[0];

    // بررسی شبکه فعلی
    const chainId = await window.ethereum.request({ method: 'eth_chainId' });
    if (chainId !== sonicTestnet.chainId) {
      await switchToSonicTestnet();
    }

    // برگرداندن provider و signer برای استفاده‌های بعدی
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();

    return { address, provider, signer };

  } catch (err) {
    console.error('❌ خطا در اتصال کیف پول:', err);
    return null;
  }
}

async function switchToSonicTestnet() {
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: sonicTestnet.chainId }]
    });
  } catch (switchError) {
    if (switchError.code === 4902) {
      await window.ethereum.request({
        method: 'wallet_addEthereumChain',
        params: [sonicTestnet]
      });
    } else {
      throw switchError;
    }
  }
}
