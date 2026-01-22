
const { ethers } = require("ethers");

async function main() {
    const provider = new ethers.JsonRpcProvider("https://evm-t3.cronos.org");
    const address = "0xD3e45Fdbe76735cDcfCD0e6D386b62C84D54720c";

    console.log(`Checking code at ${address} on Cronos Testnet...`);
    const code = await provider.getCode(address);

    if (code === "0x") {
        console.log("No code found at this address (it is an EOA or undeployed).");
    } else {
        console.log(`Code found! Length: ${code.length} bytes.`);
    }
}

main().catch(console.error);
