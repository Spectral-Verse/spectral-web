"use client";

import { useWalletStore } from "@/store/wallet-store";

export function useWallet() {
  const { address, isConnected, connect, disconnect } = useWalletStore();

  const handleConnect = async () => {
    // Conceptual Freighter integration
    // const addr = await window.freighter.getPublicKey();
    // connect(addr);
    connect("G..." + "0".repeat(54)); // Mock connection
  };

  return {
    address,
    isConnected,
    connect: handleConnect,
    disconnect,
  };
}
