require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config({ path: ".env.local" });

console.log("Loaded PRIVATE_KEY:", process.env.PRIVATE_KEY ? process.env.PRIVATE_KEY.substring(0, 6) + "..." : "undefined");
console.log("Current directory:", process.cwd());


/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
    solidity: "0.8.20",
    networks: {
        cronos: {
            url: "https://evm.cronos.org",
            chainId: 25,
            accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
        },
        cronos_testnet: {
            url: "https://evm-t3.cronos.org",
            chainId: 338,
            accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
        },
    },
};
