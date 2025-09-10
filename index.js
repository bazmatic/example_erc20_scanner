import { ethers } from "ethers";

const RPC_URL = "YOUR_RPC_URL";

// Example addresses - replace with actual addresses you want to query
const senderAddress = "0x8b503c95dC22F3F2b5d22BBA8a49451991EAF8c0"; // Replace with actual sender
const receiverAddress = "0x698c3d941BD05FcAa62b87481e087C1D7F02d3f7"; // Replace with actual receiver
const tokenContractAddress = "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"; // USDC contract

// ERC20 Transfer event ABI
const ERC20_TRANSFER_ABI = [
  "event Transfer(address indexed from, address indexed to, uint256 value)",
];

async function getERC20Transfers() {
  try {
    console.log("Scanning for ERC20 Transfer events...");
    console.log(`Sender: ${senderAddress}`);
    console.log(`Receiver: ${receiverAddress}`);
    console.log(`Token Contract: ${tokenContractAddress}`);
    console.log("---");

    // Create provider
    const provider = new ethers.providers.JsonRpcProvider(RPC_URL);

    // Create contract instance
    const contract = new ethers.Contract(
      tokenContractAddress,
      ERC20_TRANSFER_ABI,
      provider
    );

    // Get current block number
    const currentBlock = await provider.getBlockNumber();
    console.log(`Current block: ${currentBlock}`);

    // Scan last 10 blocks for Transfer events (Alchemy free tier limit)
    const fromBlock = currentBlock - 9;
    const toBlock = currentBlock;

    console.log(`Scanning blocks ${fromBlock} to ${toBlock}...`);

    // Create filter for Transfer events from sender to receiver
    const filter = contract.filters.Transfer(senderAddress, receiverAddress);

    // Query the events
    const events = await contract.queryFilter(filter, fromBlock, toBlock);

    console.log(`\nFound ${events.length} Transfer events:`);

    events.forEach((event, index) => {
      console.log(`\nTransfer ${index + 1}:`);
      console.log(`  Transaction Hash: ${event.transactionHash}`);
      console.log(`  Block Number: ${event.blockNumber}`);
      console.log(`  From: ${event.args.from}`);
      console.log(`  To: ${event.args.to}`);
      console.log(
        `  Value: ${ethers.utils.formatUnits(event.args.value, 6)} USDC`
      ); // USDC has 6 decimals
      console.log(`  Log Index: ${event.logIndex}`);
    });
  } catch (error) {
    console.error("Error scanning for Transfer events:", error);
  }
}

// Run the example
getERC20Transfers();
