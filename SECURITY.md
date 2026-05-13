# Security Policy

## Responsible Disclosure

If you discover a security vulnerability, please report it to the Spectra maintainers.

## Wallet & Private Keys

- **No Private Key Storage**: Spectra Web never requests or stores your private keys.
- **External Signing**: All transactions are built by the application but must be signed by an external wallet extension (e.g., Freighter).
- **Verification**: Always review transaction details in your wallet before signing.

## Data Trust

- **Contract Verification**: While the UI provides a convenient interface, always verify the direct contract state for high-value operations.
- **Indexer Reliability**: Data fetched from the Spectra Indexer is for convenience and may experience minor sync delays.

**Warning**: Do not rely on this interface alone for high-value transactions without independent verification.
