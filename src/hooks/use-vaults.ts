"use client";

import { useQuery } from "@tanstack/react-query";
import { MOCK_VAULTS } from "@/lib/mock-data";

export function useVaults() {
  return useQuery({
    queryKey: ["vaults"],
    queryFn: async () => {
      // In a real app, this would fetch from the indexer
      // const res = await fetch(`${process.env.NEXT_PUBLIC_SPECTRA_INDEXER_URL}/v1/vaults`);
      // return res.json();
      
      // Simulating network delay
      await new Promise(resolve => setTimeout(resolve, 500));
      return MOCK_VAULTS;
    },
  });
}

export function useVault(id: string) {
  return useQuery({
    queryKey: ["vault", id],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 300));
      const vault = MOCK_VAULTS.find(v => v.id === id);
      if (!vault) throw new Error("Vault not found");
      return vault;
    },
    enabled: !!id,
  });
}
