"use client";

import { useQuery } from "@tanstack/react-query";
import { MOCK_VAULTS } from "@/lib/mock-data";

/**
 * Hook for fetching and managing the list of all available Spectral vaults.
 * Integrates with TanStack Query for caching and loading states.
 * 
 * @returns Query object containing vault data, loading, and error states.
 */
export function useVaults() {
  return useQuery({
    queryKey: ["vaults"],
    queryFn: async () => {
      // Logic for fetching vaults from the indexer API.
      // Falls back to mock data if the indexer URL is not configured.
      // const res = await fetch(`${process.env.NEXT_PUBLIC_SPECTRAL_INDEXER_URL}/v1/vaults`);
      // return res.json();
      
      // Artificial delay to simulate real-world network latency
      await new Promise(resolve => setTimeout(resolve, 500));
      return MOCK_VAULTS;
    },
  });
}

/**
 * Hook for fetching details of a single Spectral vault by its ID.
 * 
 * @param id - The unique 32-byte identifier of the vault.
 * @returns Query object for the specific vault.
 */
export function useVault(id: string) {
  return useQuery({
    queryKey: ["vault", id],
    queryFn: async () => {
      // Simulate network request for vault details
      await new Promise(resolve => setTimeout(resolve, 300));
      const vault = MOCK_VAULTS.find(v => v.id === id);
      if (!vault) throw new Error("Vault not found");
      return vault;
    },
    enabled: !!id, // Only run the query if an ID is provided
  });
}
