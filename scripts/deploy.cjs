const hre = require("hardhat");

async function main() {
    const currentTimestampInSeconds = Math.round(Date.now() / 1000);
    const unlockTime = currentTimestampInSeconds + 60;

    console.log("Deploying SpendingWallet contract...");

    const SpendingWallet = await hre.ethers.getContractFactory("SpendingWallet");
    const wallet = await SpendingWallet.deploy();

    await wallet.waitForDeployment();

    console.log(
        `SpendingWallet deployed to: ${await wallet.getAddress()}`
    );
}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
