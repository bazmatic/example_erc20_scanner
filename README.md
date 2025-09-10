# EthersJS ERC20 Transfer Events Example

A minimal example demonstrating how to scan for ERC20 token transfer events using EthersJS.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Update the addresses in `index.js`:

   - `senderAddress`: The wallet address that sent the tokens
   - `receiverAddress`: The wallet address that received the tokens
   - `tokenContractAddress`: The ERC20 token contract address

3. Run the example:

```bash
npm start
```

## What it does

This example uses EthersJS to:

- Connect to Ethereum mainnet via Alchemy RPC
- Create a contract instance for the ERC20 token
- Use event filters to find Transfer events between specific addresses
- Scan the last 1000 blocks for matching events
- Display transfer details including transaction hash, block number, and token amounts

The example uses the USDC contract (0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48) by default and scans for transfers between the specified sender and receiver addresses.
