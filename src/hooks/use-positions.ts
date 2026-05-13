"use client";

import { useQuery } from "@tanstack/react-query";
import { MOCK_POSITIONS } from "@/lib/mock-data";
import { useWallet } from "./use-wallet";

export function usePositions() {
  const { address, isConnected } = useWallet();

  return useQuery({
    queryKey: ["positions", address],
    queryFn: async () => {
      if (!isConnected || !address) return [];
      
      await new Promise(resolve => setTimeout(resolve, 500));
      return MOCK_POSITIONS;
    },
    enabled: isConnected,
  });
}
