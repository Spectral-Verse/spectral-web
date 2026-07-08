# Spectral Web

Spectral Web is a professional web application for discovering, creating, and managing transparent on-chain asset basket vaults on the Stellar network.

## Core Workflows

- **Discovery**: Explore a curated list of asset basket vaults with detailed allocation and performance metrics.
- **Creation**: Intuitive tools for strategy creators to launch new vaults with custom asset allocations.
- **Participation**: Wallet-aware workflows for users to deposit assets, receive shares, and manage their positions.
- **Management**: Permissioned tools for vault managers and rebalance authorities to update metadata and allocation targets.

## Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [shadcn/ui](https://ui.shadcn.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand) & [TanStack Query](https://tanstack.com/query)
- **Charts**: [Recharts](https://recharts.org/)
- **Stellar Integration**: [Stellar SDK](https://github.com/stellar/js-stellar-sdk)

## Getting Started

### Prerequisites

- Node.js 18+
- [Freighter Wallet](https://www.stellar.org/freighter/) (for live interactions)

### Installation

```bash
cd spectra-web
npm install
```

### Development

```bash
npm run dev
```

### Environment Variables

Copy `.env.example` to `.env.local` and configure your RPC and Indexer endpoints:
```bash
NEXT_PUBLIC_SOROBAN_RPC_URL=https://soroban-testnet.stellar.org
NEXT_PUBLIC_NETWORK_PASSPHRASE="Test SDF Network ; September 2015"
NEXT_PUBLIC_SPECTRA_CONTRACT_ID=CA...
NEXT_PUBLIC_SPECTRA_INDEXER_URL=http://localhost:3000
```

## Security

Please see [SECURITY.md](SECURITY.md) for security policies. Spectra Web does not store private keys; all transactions must be signed via an external wallet.


## License

MIT
