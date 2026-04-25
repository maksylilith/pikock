"use client";
import React, { useState, useEffect } from "react";
import { Feather } from "lucide-react";
import { PeraWalletConnect } from "@perawallet/connect";

const peraWallet = new PeraWalletConnect();

export default function LoginCard() {
  const [method, setMethod] = useState<"email" | "web3">("email");
  const [accountAddress, setAccountAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionError, setConnectionError] = useState(false);

  useEffect(() => {
    peraWallet.reconnectSession().then((accounts) => {
      peraWallet.connector?.on("disconnect", handleDisconnectWallet);
      if (accounts.length) {
        setAccountAddress(accounts[0]);
        routeToStudentLogin(accounts[0]);
      }
    });

    return () => {
      peraWallet.connector?.off("disconnect");
    };
  }, []);

  const routeToStudentLogin = (address: string) => {
    window.location.href = `https://peacockhill-lms.vercel.app/login?wallet=${address}`;
  };

  const handleConnectWallet = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsConnecting(true);
    setConnectionError(false);
    peraWallet
      .connect()
      .then((newAccounts) => {
        peraWallet.connector?.on("disconnect", handleDisconnectWallet);
        setAccountAddress(newAccounts[0]);
        routeToStudentLogin(newAccounts[0]);
      })
      .catch((error) => {
        if (error?.data?.type !== "CONNECT_MODAL_CLOSED") {
          console.error("Wallet connection failed:", error);
        }
        setConnectionError(true);
      })
      .finally(() => {
        setIsConnecting(false);
      });
  };

  const handleDisconnectWallet = () => {
    peraWallet.disconnect();
    setAccountAddress(null);
  };

  return (
    <div className="mt-16 lg:mt-0 bg-white border border-[var(--color-primary)] p-8 md:p-12 rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.15)] w-full max-w-md mx-auto">
      <h3 className="text-2xl font-bold flex items-center justify-center gap-2 mb-8 tracking-tight uppercase text-black">
        <Feather size={28} className="text-[var(--color-primary)]" /> Peacock Hill
      </h3>

      <div className="bg-[var(--color-primary)]/70 p-3 rounded-full flex mb-8 justify-center text-sm font-bold text-white">
        Student Access Portal
      </div>

      <div className="flex justify-center mb-8 border-b border-[var(--color-primary)]">
        <button
          onClick={() => setMethod("email")}
          className={`pb-3 font-bold px-4 text-sm whitespace-nowrap transition-colors ${method === "email" ? "border-b-2 border-[var(--color-primary)] text-black" : "text-black/60 hover:text-[var(--color-primary)]"}`}
        >
          Email Login
        </button>
        <button
          onClick={() => setMethod("web3")}
          className={`pb-3 font-bold px-4 text-sm whitespace-nowrap transition-colors ${method === "web3" ? "border-b-2 border-[var(--color-primary)] text-black" : "text-black/60 hover:text-[var(--color-primary)]"}`}
        >
          Web3 Wallet
        </button>
      </div>

      {method === "email" ? (
        <>
          <div className="space-y-4 mb-6">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-4 border border-[var(--color-primary)] rounded-2xl text-sm outline-none focus:border-[var(--color-primary)] transition-colors bg-white text-black placeholder-black/50"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-4 border border-[var(--color-border-gray)] rounded-2xl text-sm outline-none focus:border-[var(--color-primary)] transition-colors bg-white text-black placeholder-black/50"
            />
          </div>

          <button
             onClick={(e) => { e.preventDefault(); window.location.href = "https://peacockhill-lms.vercel.app/login"; }}
             className="w-full py-4 bg-black text-white rounded-full font-bold text-sm hover:bg-black/80 transition-colors shadow-lg"
          >
            Sign In
          </button>

          <div className="flex items-center gap-4 my-6 opacity-60">
             <div className="flex-1 h-px bg-black/20"></div>
             <span className="text-xs font-bold text-black/50 uppercase tracking-widest">or</span>
             <div className="flex-1 h-px bg-black/20"></div>
          </div>

          <button
             onClick={(e) => { e.preventDefault(); window.location.href = "https://peacockhill-lms.vercel.app/login"; }}
             className="flex items-center justify-center gap-2.5 w-full bg-white hover:bg-white/90 border border-black text-black rounded-full py-4 transition-all font-bold shadow-sm"
          >
             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 21.54 22.03">
               <path d="M18.27,19.37A11.54,11.54,0,0,0,21.34,9H11v4.28h5.9a4.86,4.86,0,0,1-2.2,3.3Z" className="fill-[#4285f4]" />
               <path d="M1.15,16a11.1,11.1,0,0,0,14.93,4.88,10.85,10.85,0,0,0,2.19-1.46l-3.58-2.78A6.63,6.63,0,0,1,4.8,13.12Z" className="fill-[#34a853]" />
               <path d="M4.8,13.12a6.62,6.62,0,0,1,0-4.22L1.15,6.06a11.19,11.19,0,0,0,0,9.89Z" className="fill-[#fbbc02]" />
               <path d="M4.8,8.9c1.27-4,6.71-6.31,10.35-2.89l3.18-3.13A10.93,10.93,0,0,0,1.15,6.06Z" className="fill-[#ea4335]" />
             </svg>
             <span>Continue with Google</span>
          </button>
        </>
      ) : (
        <>
          <div className="text-center mb-4">
            <p className="text-sm font-medium text-black/60">
              Securely connect your Algorand wallet. No password required.
            </p>
          </div>
          <button
            onClick={accountAddress ? handleDisconnectWallet : handleConnectWallet}
            disabled={isConnecting}
            className="w-full py-4 border border-black rounded-2xl font-bold text-sm text-black hover:bg-black/10 hover:border-black transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isConnecting ? (
              <>
                <div className="w-4 h-4 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div>
                Connecting...
              </>
            ) : accountAddress ? (
              <>
                <div className="w-2 h-2 rounded-full bg-[var(--color-primary)]"></div> Connected: {accountAddress.slice(0, 6)}...{accountAddress.slice(-4)}
              </>
            ) : (
              <>
                <div className="w-5 h-5 rounded-full bg-[var(--color-primary-soft)]"></div> Pera Wallet
              </>
            )}
          </button>
          
          {connectionError && (
             <p className="text-black text-xs text-center mt-3 font-semibold">
               Connection cancelled. Please try again.
             </p>
          )}
        </>
      )}

      {method === "email" && (
        <div className="mt-6 text-center text-xs text-black mt-6">
          <span className="px-2 bg-white relative z-10">or select Web3 Wallet</span>
          <div className="absolute w-full h-px bg-black left-0 top-1/2 -translate-y-1/2 opacity-0"></div>
        </div>
      )}
    </div>
  );
}
