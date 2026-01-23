# Cronos x402 Spending Wallet 🤖💰

A programmable spending wallet for autonomous AI agents on the Cronos blockchain. This smart contract system allows users to delegate spending authority to AI agents with customizable limits and constraints.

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

### Smart Contract (`SpendingWallet.sol`)

The core smart contract provides:
- Owner-controlled agent configuration
- Allowance-based spending system
- Per-transaction limits
- Instant revocation capabilities
- Direct CRO deposit support

### Frontend (`index.html`)

A modern, responsive web interface featuring:
- Wallet connection via MetaMask
- Agent configuration panel
- Real-time status monitoring
- Payment execution interface
- Contract funding functionality

## 🚀 Quick Start

### Prerequisites

- [MetaMask](https://metamask.io) browser extension
- Cronos Testnet TCRO tokens (get from [Cronos Faucet](https://cronos.org/faucet))

### Deployment

1. **Deploy the Smart Contract**
   ```bash
   # Using Remix IDE or Hardhat
   # Deploy SpendingWallet.sol to Cronos Testnet
   ```

2. **Update Contract Address**
   ```javascript
   // In index.html, update the CONTRACT_ADDRESS
   const CONTRACT_ADDRESS = "YOUR_DEPLOYED_CONTRACT_ADDRESS";
   ```

3. **Launch the Frontend**
   ```bash
   # Serve the HTML file locally
   python -m http.server 5500
   # Or use any local server
   ```

4. **Access the Application**
   ```
   http://localhost:5500/index.html
   ```

## 📖 Usage Guide

### 1. Connect Your Wallet

- Click "Connect Wallet" button
- Approve MetaMask connection
- Ensure you're on Cronos Testnet (Chain ID: 338)

### 2. Configure an AI Agent

- Enter the agent's wallet address
- Set total allowance (e.g., 10 CRO)
- Set max per transaction (e.g., 2 CRO)
- Click "Set Agent Configuration"
- Confirm the transaction in MetaMask

### 3. Fund the Contract

- Enter the amount to deposit
- Click "Deposit CRO"
- Confirm the transaction

### 4. Agent Makes Payments

The configured agent can now:
- Call `agentPay(address to, uint256 amount)` function
- Send payments up to the max per transaction limit
- Continue until the total allowance is exhausted

### 5. Monitor & Revoke

- View real-time agent status and remaining allowance
- Click "Revoke Agent Access" to immediately stop all agent payments

## 🔧 Contract Functions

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

## 🛠️ Tech Stack

- **Smart Contract**: Solidity ^0.8.20
- **Blockchain**: Cronos Testnet
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Web3 Library**: Ethers.js v5.7.2
- **Wallet**: MetaMask

## 📊 Contract Details

- **Network**: Cronos Testnet
- **Chain ID**: 338
- **Contract Address**: `0xD3e45Fdbe76735cDcfCD0e6D386b62C84D54720c`
- **Block Explorer**: [Cronos Testnet Explorer](https://explorer.cronos.org/testnet)

## 🎨 UI Features

- Modern gradient design with glassmorphism effects
- Responsive layout for mobile and desktop
- Real-time status updates
- Smooth animations and transitions
- Color-coded status messages
- Network auto-detection and switching

## 🧪 Testing

1. Deploy contract to Cronos Testnet
2. Fund owner wallet with TCRO
3. Configure a test agent address
4. Deposit funds to contract
5. Test agent payments within limits
6. Verify allowance tracking
7. Test revocation functionality

## 📝 Events

The contract emits the following events:

```solidity
AgentConfigured(address indexed agent, uint256 totalAllowance, uint256 maxPerTx)
AgentPayment(address indexed agent, address indexed to, uint256 amount)
AgentRevoked(address indexed agent)
FundsDeposited(address indexed from, uint256 amount)
FundsWithdrawn(address indexed owner, uint256 amount)
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## ⚠️ Disclaimer

This project is for educational and experimental purposes. Use at your own risk. Always test thoroughly on testnet before considering mainnet deployment.

## 📄 License

MIT License

## 🔗 Links

- [Cronos Documentation](https://docs.cronos.org/)
- [MetaMask Documentation](https://docs.metamask.io/)
- [Ethers.js Documentation](https://docs.ethers.org/v5/)


Built with ❤️ for the Cronos blockchain ecosystem

## 👤 Author

**Shreyash**
- GitHub: [@iamshreyash7](https://github.com/iamshreyash7)
- Website: [Your Portfolio URL]

---