export const MOCK_VAULTS = [
  {
    id: "blue-chip-basket",
    name: "Blue-Chip Basket",
    tvl: 540000,
    apr: 12.5,
    status: "Active",
    manager: "GD..." + "0".repeat(54),
    rebalanceAuthority: "GA..." + "0".repeat(54),
    baseAsset: "XLM",
    managementFeeBps: 100,
    totalShares: 1000000,
    allocations: [
      { asset: "USDC", targetBps: 4000, balance: 216000 },
      { asset: "BTC", targetBps: 3000, balance: 162000 },
      { asset: "ETH", targetBps: 3000, balance: 162000 },
    ],
    metadataHash: "sha256:...",
    history: [
      { type: "Rebalance", date: "2024-05-10", description: "Updated target weights" },
      { type: "Deposit", date: "2024-05-12", description: "Large deposit of 50,000 USDC" },
    ]
  },
  {
    id: "stable-yield",
    name: "Stable Yield",
    tvl: 2100000,
    apr: 6.2,
    status: "Active",
    manager: "GD..." + "1".repeat(54),
    rebalanceAuthority: "GA..." + "1".repeat(54),
    baseAsset: "USDC",
    managementFeeBps: 50,
    totalShares: 2100000,
    allocations: [
      { asset: "USDC", targetBps: 10000, balance: 2100000 },
    ],
    metadataHash: "sha256:...",
    history: []
  }
];

export const MOCK_POSITIONS = [
  {
    vaultId: "blue-chip-basket",
    shares: 50000,
    value: 27000,
    percentage: 5,
  }
];
