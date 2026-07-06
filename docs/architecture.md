# Frontend Architecture

Spectral Web is built with Next.js 14 using the App Router, focusing on a clean, modular, and testable codebase.

## Directory Structure

- **src/app**: Next.js App Router pages and layouts.
- **src/components**: Reusable UI components, split into general components and `ui/` primitives (shadcn).
- **src/hooks**: Custom React hooks for wallet, contract, and indexer interactions.
- **src/lib**: Core logic including Spectral Verse contract clients, formatters, and wallet abstractions.
- **src/store**: Global state management using Zustand for lightweight app and wallet state.
- **src/types**: TypeScript interfaces for all domain models.

## Data Flow

1.  **Asynchronous Data**: Handled by TanStack Query for caching and revalidation.
2.  **Contract Interaction**: Mediated by `SpectralClient`, which prepares transactions for external signing.
3.  **Indexer Integration**: Consumes structured data from the Spectral Indexer when available, falling back to direct RPC or mock data.
4.  **Wallet Interaction**: Abstracted via `useWallet` hook, supporting Freighter for transaction signing.

## Design Principles

- **Accessibility First**: Using Radix UI primitives via shadcn/ui to ensure keyboard and screen reader support.
- **Responsive Design**: Mobile-first layout using Tailwind CSS.
- **Type Safety**: Strict TypeScript across the entire application, with Zod for runtime validation.
