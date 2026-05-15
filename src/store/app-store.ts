import { create } from 'zustand';

/**
 * Global application state interface.
 * 
 * This store manages the environmental configuration for the Spectra frontend,
 * including connection details for the Stellar network, Soroban RPC, and
 * the custom Spectra Indexer.
 */
interface AppState {
  /** 
   * The identifier for the target Stellar network.
   * Commonly "testnet", "futurenet", or "mainnet".
   */
  network: string;
  /** 
   * The endpoint for the Soroban RPC server.
   * Used by the SDK for on-chain queries and transaction submission.
   */
  rpcUrl: string;
  /** 
   * The base URL for the Spectra Indexer API.
   * Used for fetching aggregated vault data, positions, and history.
   */
  indexerUrl: string;
  /** 
   * The primary contract ID for the Spectra vault system.
   */
  contractId: string;
  /** 
   * Updates the active network and triggers a re-initialization of clients.
   * @param network - The new network name.
   */
  setNetwork: (network: string) => void;
  /** 
   * Sets a custom Soroban RPC endpoint.
   * @param url - The new RPC URL.
   */
  setRpcUrl: (url: string) => void;
  /** 
   * Sets a custom Indexer API endpoint.
   * @param url - The new Indexer URL.
   */
  setIndexerUrl: (url: string) => void;
  /** 
   * Updates the target Spectra contract ID.
   * @param id - The new contract address.
   */
  setContractId: (id: string) => void;
}

/**
 * Zustand store for application-wide settings and configuration.
 * 
 * This store provides reactive access to system-level settings, allowing
 * components to stay in sync with network or environment changes.
 * 
 * Initial values are populated from `process.env` where available.
 */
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
