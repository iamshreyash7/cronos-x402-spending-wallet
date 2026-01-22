
const { ethers } = require("ethers");
require("dotenv").config({ path: ".env.local" });

async function main() {
    const privateKey = process.env.PRIVATE_KEY;
    if (!privateKey) {
        console.log("No PRIVATE_KEY found");
        return;
    }
    const wallet = new ethers.Wallet(privateKey);
    console.log(`Address: ${wallet.address}`);

    const mainnetProvider = new ethers.JsonRpcProvider("https://evm.cronos.org");
    try {
        const balanceMain = await mainnetProvider.getBalance(wallet.address);
        console.log(`Mainnet Balance: ${ethers.formatEther(balanceMain)} CRO`);
    } catch (e) {
        console.log("Error checking Mainnet:", e.message);
    }

    const testnetProvider = new ethers.JsonRpcProvider("https://evm-t3.cronos.org");
    try {
        const balanceTest = await testnetProvider.getBalance(wallet.address);
        console.log(`Testnet Balance: ${ethers.formatEther(balanceTest)} TCRO`);
    } catch (e) {
        console.log("Error checking Testnet:", e.message);
    }
}

main().catch(console.error);
