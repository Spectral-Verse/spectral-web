import { create } from 'zustand';

interface AppState {
  network: string;
  rpcUrl: string;
  indexerUrl: string;
  contractId: string;
  setNetwork: (network: string) => void;
  setRpcUrl: (url: string) => void;
  setIndexerUrl: (url: string) => void;
  setContractId: (id: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  network: process.env.NEXT_PUBLIC_NETWORK_NAME || 'testnet',
  rpcUrl: process.env.NEXT_PUBLIC_SOROBAN_RPC_URL || 'https://soroban-testnet.stellar.org',
  indexerUrl: process.env.NEXT_PUBLIC_SPECTRA_INDEXER_URL || 'http://localhost:3000',
  contractId: process.env.NEXT_PUBLIC_SPECTRA_CONTRACT_ID || '',
  setNetwork: (network) => set({ network }),
  setRpcUrl: (rpcUrl) => set({ rpcUrl }),
  setIndexerUrl: (indexerUrl) => set({ indexerUrl }),
  setContractId: (contractId) => set({ contractId }),
}));
