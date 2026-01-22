Cronos x402 Spending-Limit Wallet 💳

A minimal demonstration of x402-style programmable payments adapted for Cronos EVM, showing how delegated agents can execute on-chain payments securely within predefined spending limits.

⸻

🚨 Problem

Autonomous agents, services, and applications often need to execute on-chain payments.
Giving full wallet access is unsafe ⚠️, while manual approvals break automation and scalability.

There is a strong need for programmable payment authorization that enables autonomy without compromising user funds.

⸻

✅ Solution

This project implements a spending-limit based programmable wallet where a user can authorize an external agent to execute payments under strict constraints.

The wallet enforces:
	•	👤 Who can spend (authorized agent)
	•	💰 How much can be spent per transaction
	•	🛑 Instant revocation by the owner

This enables safe, automated, and agent-driven payments.

⸻

🔄 How It Works
	1.	The user deploys and funds the wallet contract
	2.	The user assigns an agent address and a maximum spending limit
	3.	The agent executes payments only within the allowed limit
	4.	The user can revoke the agent at any time

This design cleanly separates payment authorization from payment execution 🔐.

⸻

🔗 x402 Relevance

This implementation follows the x402 payment model by decoupling authorization logic from execution logic.

Instead of granting full wallet control, users define programmable payment rules, while agents can only execute payments that satisfy those rules. This pattern is well-suited for autonomous services, APIs, and future AI-powered payment systems 🤖.

⸻

📜 Smart Contract Overview

The core contract is SpendingLimitWallet.sol, which includes:
	•	Owner-controlled agent assignment
	•	Per-transaction spending limit enforcement
	•	Secure native token transfers
	•	Emergency agent revocation

The contract is intentionally minimal to clearly demonstrate x402 concepts in a hackathon-friendly MVP.

⸻

🛠 What I Built / Modified

For the Cronos x402 PayTech Hackathon, this project adapts and simplifies an existing x402 payment reference implementation with the following contributions:
	•	Adapted the x402 payment flow for Cronos EVM
	•	Added a spending-limit based delegated wallet smart contract
	•	Simplified the architecture for a solo-builder MVP
	•	Refactored documentation for clarity and evaluation

⸻

🚀 Deployment

The SpendingLimitWallet contract can be deployed on Cronos EVM using tools such as Remix or Hardhat.
A sample deployment can be used to demonstrate agent-based payment execution.

⸻

📌 Attribution

This project is based on the open-source repository:

https://github.com/Now-Or-Never/solana-x402-payment

Original authors: Now-Or-Never / solship
License: MIT

The original implementation was adapted and modified for the Cronos x402 PayTech Hackathon.

⸻

🌱 Future Improvements
	•	ERC20 token support
	•	Daily or time-based spending limits
	•	Signature-based x402 payment policies
	•	AI-powered autonomous payment agents
	•	Frontend dashboard for agent management

