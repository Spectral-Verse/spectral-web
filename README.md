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

- **Node.js 18+**: Required for building and running the project.
- **npm**: Included with Node.js.
- **[Freighter Wallet](https://www.stellar.org/freighter/)**: Required for live interactions with the Stellar network.

### Installation

1. Clone the repository to your local machine.
2. Navigate into the project directory and install dependencies:

```bash
npm install
```

### Environment Variables

Before running the application, you need to configure your environment variables. Copy the `.env.example` file to `.env.local`:

```bash
cp .env.example .env.local
```

Then, configure your RPC and Indexer endpoints in `.env.local`:
```env
NEXT_PUBLIC_SOROBAN_RPC_URL=https://soroban-testnet.stellar.org
NEXT_PUBLIC_NETWORK_PASSPHRASE="Test SDF Network ; September 2015"
NEXT_PUBLIC_SPECTRA_CONTRACT_ID=CA...
NEXT_PUBLIC_SPECTRA_INDEXER_URL=http://localhost:3000
```

### Running the Development Server

Start the local development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### Production Build

To create a production-ready build and start the production server:

```bash
npm run build
npm run start
```

### Running Tests

We use Vitest for unit tests and Playwright for end-to-end (E2E) testing.

- **Run unit tests**:
  ```bash
  npm run test
  ```
- **Run unit tests in watch mode**:
  ```bash
  npm run test:watch
  ```
- **Run E2E tests**:
  ```bash
  npm run test:e2e
  ```

## Contributing

We welcome contributions to Spectral Web! To ensure a smooth workflow, please follow our contribution guidelines.

1. Create a new branch for your feature or bugfix.
2. Make your changes and ensure they follow our standards.
3. Run formatting, linting, and type checking before committing:
   ```bash
   npm run format
   npm run lint
   npm run typecheck
   ```
4. Run all tests to ensure nothing is broken.
5. Submit a pull request.

For detailed information, please read our [Contribution Guidelines](CONTRIBUTING.md).

## Security

Please see [SECURITY.md](SECURITY.md) for security policies. Spectra Web does not store private keys; all transactions must be signed via an external wallet.


## License

MIT
