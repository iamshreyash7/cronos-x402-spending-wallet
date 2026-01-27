# Cronos x402 Spending Wallet 🤖💰

A programmable spending wallet for autonomous AI agents on the Cronos blockchain. This smart contract system allows users to delegate spending authority to AI agents with customizable limits and constraints.

## 🌐 Live Demo

**🚀 Try it live**: [https://cronos-x402-spending-wallet.vercel.app/](https://cronos-x402-spending-wallet.vercel.app/)

**📜 Smart Contract**: [View on Cronos Testnet Explorer](https://explorer.cronos.org/testnet/address/0xD3e45Fdbe76735cDcfCD0e6D386b62C84D54720c)

### Quick Start Guide
1. Visit the [live demo](https://cronos-x402-spending-wallet.vercel.app/)
2. Click "Add Cronos Network to MetaMask"
3. Click "Connect Wallet"
4. Get testnet TCRO from [Cronos Faucet](https://cronos.org/faucet)
5. Start configuring your AI agent!

---

## 🌟 Features

- **Programmable Spending Limits**: Set total allowance and per-transaction limits for AI agents
- **Secure Agent Management**: Configure, monitor, and revoke agent access at any time
- **Real-time Dashboard**: Modern web interface to manage your wallet and agent configurations
- **Transparent Operations**: All transactions are on-chain and verifiable
- **MetaMask Integration**: Seamless connection with MetaMask wallet
- **Cronos Testnet Ready**: Deployed and tested on Cronos Testnet

## 🎯 Use Cases

- Autonomous payment systems for AI agents
- Automated recurring payments with spending caps
- Safe delegation of wallet authority to scripts/bots
- Testing AI agent payment capabilities in a controlled environment

## 🏗️ Architecture

```mermaid
graph TB
    subgraph "User Interface"
        A[Web Dashboard<br/>index.html]
    end
    
    subgraph "Web3 Layer"
        B[MetaMask Wallet]
        C[Ethers.js Library]
    end
    
    subgraph "Cronos Blockchain"
        D[SpendingWallet Contract<br/>0xD3e4...720c]
    end
    
    subgraph "Actors"
        E[👤 Owner]
        F[🤖 AI Agent]
        G[💰 Recipients]
    end
    
    A -->|Connect| B
    A -->|Web3 Calls| C
    C -->|JSON-RPC| D
    
    E -->|Configure Agent| D
    E -->|Deposit Funds| D
    E -->|Revoke Access| D
    
    F -->|Make Payments| D
    D -->|Transfer CRO| G
    
    D -->|Events| A
    
    style D fill:#667eea,stroke:#764ba2,stroke-width:3px,color:#fff
    style E fill:#48bb78,stroke:#38a169,stroke-width:2px,color:#fff
    style F fill:#ed8936,stroke:#dd6b20,stroke-width:2px,color:#fff
    style G fill:#4299e1,stroke:#3182ce,stroke-width:2px,color:#fff
```

### System Flow

```mermaid
sequenceDiagram
    participant Owner
    participant Dashboard
    participant Contract
    participant Agent
    participant Recipient
    
    Owner->>Dashboard: Connect MetaMask
    Dashboard->>Contract: Deploy/Connect
    
    Owner->>Contract: setAgent(address, allowance, maxPerTx)
    Contract-->>Dashboard: AgentConfigured Event
    
    Owner->>Contract: Deposit CRO
    Contract-->>Dashboard: FundsDeposited Event
    
    Agent->>Contract: agentPay(recipient, amount)
    Contract->>Contract: Check allowance & limits
    Contract->>Recipient: Transfer CRO
    Contract-->>Dashboard: AgentPayment Event
    Contract-->>Dashboard: Update remaining allowance
    
    Owner->>Contract: revokeAgent()
    Contract-->>Dashboard: AgentRevoked Event
```

## 📖 How to Use

### 1. Connect Your Wallet

- Visit the [live app](https://cronos-x402-spending-wallet.vercel.app/)
- Click "Connect Wallet" button
- Approve MetaMask connection
- Ensure you're on Cronos Testnet (Chain ID: 338)

### 2. Configure an AI Agent

**Important**: Use two different MetaMask accounts:
- **Account 1**: Owner (controls the wallet)
- **Account 2**: Agent (has limited spending power)

Steps:
1. Connect with Account 1 (Owner)
2. Enter Account 2's address as the agent
3. Set total allowance (e.g., 10 CRO)
4. Set max per transaction (e.g., 2 CRO)
5. Click "Set Agent Configuration"
6. Confirm the transaction in MetaMask

### 3. Fund the Contract

- Enter the amount to deposit (e.g., 15 CRO)
- Click "Deposit CRO"
- Confirm the transaction

### 4. Agent Makes Payments

1. Switch to Account 2 in MetaMask (the agent account)
2. The UI will update to show the new account
3. Go to "Agent Payment" section
4. Enter recipient address
5. Enter payment amount (within limits)
6. Click "Send Payment"
7. Transaction succeeds! ✅

### 5. Monitor & Revoke

- Switch back to Account 1 (Owner)
- View real-time agent status and remaining allowance
- Click "Revoke Agent Access" to immediately stop all agent payments

## 🔧 Smart Contract Functions

### Owner Functions

```solidity
// Configure an AI agent
setAgent(address _agent, uint256 _totalAllowance, uint256 _maxPerTx)

// Revoke agent access
revokeAgent()

// Withdraw funds
withdraw()
withdrawAmount(uint256 amount)

// Transfer ownership
transferOwnership(address newOwner)
```

### Agent Functions

```solidity
// Make a payment (only callable by configured agent)
agentPay(address payable to, uint256 amount)
```

### View Functions

```solidity
getAgentInfo() // Returns agent address, allowances, and limits
getBalance() // Returns contract balance
isAgent(address _address) // Check if address is the agent
```

## 🔒 Security Features

- **Owner-only Configuration**: Only the wallet owner can set or revoke agents
- **Agent-only Payments**: Only the configured agent can execute payments
- **Dual Spending Limits**: Both per-transaction and total allowance caps
- **Instant Revocation**: Owner can immediately stop all agent activity
- **Balance Checks**: Contract validates sufficient funds before transfers
- **Role Separation**: Clear distinction between owner and agent roles

## 🛠️ Tech Stack

- **Smart Contract**: Solidity ^0.8.20
- **Blockchain**: Cronos Testnet
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Web3 Library**: Ethers.js v5.7.2
- **Wallet**: MetaMask
- **Deployment**: Vercel

## 📊 Contract Details

- **Network**: Cronos Testnet
- **Chain ID**: 338
- **Contract Address**: `0xD3e45Fdbe76735cDcfCD0e6D386b62C84D54720c`
- **Block Explorer**: [View Contract](https://explorer.cronos.org/testnet/address/0xD3e45Fdbe76735cDcfCD0e6D386b62C84D54720c)

## 🎨 UI Features

- Modern gradient design with glassmorphism effects
- Responsive layout for mobile and desktop
- Real-time status updates
- Smooth animations and transitions
- Color-coded status messages
- Network auto-detection and switching
- Account switching without page reload

## 🧪 Testing Instructions

### For Developers

1. **Clone the repository**
   ```bash
   git clone https://github.com/iamshreyash7/cronos-x402-spending-wallet.git
   cd cronos-x402-spending-wallet
   ```

2. **Open index.html in a local server**
   ```bash
   python -m http.server 5500
   ```

3. **Or deploy your own instance**
   ```bash
   vercel --prod
   ```

### For Judges/Testers

1. Visit [https://cronos-x402-spending-wallet.vercel.app/](https://cronos-x402-spending-wallet.vercel.app/)
2. Create two MetaMask accounts if you don't have them
3. Get TCRO from [Cronos Faucet](https://cronos.org/faucet)
4. Follow the usage guide above
5. Test all features: configure, fund, pay, revoke

## 📝 Smart Contract Events

The contract emits the following events for transparency:

```solidity
AgentConfigured(address indexed agent, uint256 totalAllowance, uint256 maxPerTx)
AgentPayment(address indexed agent, address indexed to, uint256 amount)
AgentRevoked(address indexed agent)
FundsDeposited(address indexed from, uint256 amount)
FundsWithdrawn(address indexed owner, uint256 amount)
```

## 🎥 Demo Video

https://drive.google.com/drive/folders/1QlrU8LBMzSPl06IL8E5cL3m75xtK6lqH

## 💡 Project Highlights

- ✅ Fully functional smart contract on Cronos Testnet
- ✅ Modern, intuitive web interface
- ✅ Real-world use case for AI agent payments
- ✅ Secure role-based access control
- ✅ Production-ready deployment on Vercel
- ✅ Complete documentation

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## ⚠️ Disclaimer

This project is for educational and experimental purposes. Use at your own risk. Always test thoroughly on testnet before considering mainnet deployment. This is a hackathon submission for Cronos x402 Hackathon.

## 📄 License

MIT License - see LICENSE file for details

## 🔗 Resources

- [Cronos Documentation](https://docs.cronos.org/)
- [MetaMask Documentation](https://docs.metamask.io/)
- [Ethers.js Documentation](https://docs.ethers.org/v5/)
- [Solidity Documentation](https://docs.soliditylang.org/)

## 👤 Author

**Shreyash**
- GitHub: [@iamshreyash7](https://github.com/iamshreyash7)
- Project: [Cronos x402 Spending Wallet](https://github.com/iamshreyash7/cronos-x402-spending-wallet)
- Live Demo: [https://cronos-x402-spending-wallet.vercel.app/](https://cronos-x402-spending-wallet.vercel.app/)

---

Built with ❤️ for the Cronos x402 Hackathon
