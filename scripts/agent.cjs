
const { ethers } = require("ethers");
const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: ".env.local" });

const CONTRACT_ADDRESS = "0xD3e45Fdbe76735cDcfCD0e6D386b62C84D54720c"; // Cronos Testnet

// Minimal ABI for SpendingWallet
const ABI = [
    "function agent() view returns (address)",
    "function agentPay(address payable to, uint256 amount) external",
    "function isAgent(address _address) view returns (bool)",
    "function remainingAllowance() view returns (uint256)",
    "function maxPerTx() view returns (uint256)"
];

async function main() {
    const provider = new ethers.JsonRpcProvider("https://evm-t3.cronos.org");

    // 1. Load or Generate Agent Wallet
    let privateKey = process.env.AGENT_PRIVATE_KEY;
    let wallet;

    if (!privateKey) {
        console.log("⚠️  AGENT_PRIVATE_KEY not found in .env.local");
        console.log("🎲 Generating a new random wallet...");
        wallet = ethers.Wallet.createRandom();
        privateKey = wallet.privateKey;

        // Append to .env.local
        const envPath = path.join(process.cwd(), ".env.local");
        try {
            fs.appendFileSync(envPath, `\nAGENT_PRIVATE_KEY=${privateKey}\n`);
            console.log("✅ Saved new AGENT_PRIVATE_KEY to .env.local");
        } catch (err) {
            console.error("❌ Failed to save to .env.local:", err.message);
            console.log(`Please manually add: AGENT_PRIVATE_KEY=${privateKey}`);
        }
    } else {
        wallet = new ethers.Wallet(privateKey);
    }

    // Connect wallet to provider
    const agentWallet = wallet.connect(provider);
    console.log(`\n🤖 AI Agent Address: ${agentWallet.address}`);

    // 2. Check Contract Status
    const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, agentWallet);

    console.log("Running diagnostics...");

    // Check if configured
    const isAgent = await contract.isAgent(agentWallet.address);
    if (!isAgent) {
        const currentAgent = await contract.agent();
        console.log(`\n❌ I am NOT the configured agent.`);
        console.log(`   Current Configured Agent: ${currentAgent}`);
        console.log(`\n👉 ACTION REQUIRED:`);
        console.log(`   1. Go to the Dashboard.`);
        console.log(`   2. In 'Configure Agent', paste: ${agentWallet.address}`);
        console.log(`   3. Click 'Set Agent Configuration'.`);
        return;
    }
    console.log("✅ I am efficiently configured as the agent.");

    // 3. Check Gas Balance
    const balance = await provider.getBalance(agentWallet.address);
    console.log(`⛽ Gas Balance: ${ethers.formatEther(balance)} TCRO`);

    if (balance < ethers.parseEther("0.01")) { // Using parseEther from v6 logic (ethers var) or utils
        // Ethers v5 compatibility check: ethers.utils.parseEther vs ethers.parseEther (v6)
        // Hardhat installed ethers v6 usually with hardhat-toolbox, but let's be safe.
        // checking installed version: 6.13.0 was installed.
        // verification script used formatEther which is v6.

        console.log(`\n❌ Insufficient gas!`);
        console.log(`👉 ACTION REQUIRED:`);
        console.log(`   Send at least 1 TCRO to ${agentWallet.address}`);
        return;
    }

    // 4. Execute Payment (Demo)
    console.log("\nAttempting to make a payment...");

    try {
        // Random recipient for demo
        const recipient = ethers.Wallet.createRandom().address;
        const amount = ethers.parseEther("0.1"); // 0.1 TCRO

        const tx = await contract.agentPay(recipient, amount);
        console.log(`⏳ Transaction sent: ${tx.hash}`);

        await tx.wait();
        console.log(`✅ Payment Successful!`);
        console.log(`   Paid 0.1 TCRO to ${recipient}`);

    } catch (error) {
        console.error("❌ Payment Failed:", error.message);
        if (error.message.includes("Exceeds allowance")) {
            console.log("This is likely due to spending limits. Check your remaining allowance.");
        }
    }
}

main().catch(console.error);
