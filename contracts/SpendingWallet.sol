// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title SpendingWallet
 * @dev Allows an owner to delegate spending authority to an AI agent with programmable limits
 * @notice This contract enables secure, limited spending for autonomous agents on Cronos
 */
contract SpendingWallet {
    
    // State variables
    address public owner;
    address public agent;
    uint256 public totalAllowance;
    uint256 public remainingAllowance;
    uint256 public maxPerTx;

    // Events
    event AgentConfigured(
        address indexed agent, 
        uint256 totalAllowance, 
        uint256 maxPerTx
    );
    
    event AgentPayment(
        address indexed agent, 
        address indexed to, 
        uint256 amount
    );
    
    event AgentRevoked(address indexed agent);
    
    event FundsDeposited(
        address indexed from, 
        uint256 amount
    );
    
    event FundsWithdrawn(
        address indexed owner, 
        uint256 amount
    );

    // Modifiers
    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    modifier onlyAgent() {
        require(msg.sender == agent, "Not agent");
        require(agent != address(0), "No agent configured");
        _;
    }

    /**
     * @dev Constructor sets the contract deployer as owner
     */
    constructor() {
        owner = msg.sender;
    }

    /**
     * @dev Configure the AI agent with spending limits
     * @param _agent Address of the AI agent wallet
     * @param _totalAllowance Total amount the agent can spend (in wei)
     * @param _maxPerTx Maximum amount per transaction (in wei)
     */
    function setAgent(
        address _agent,
        uint256 _totalAllowance,
        uint256 _maxPerTx
    ) external onlyOwner {
        require(_agent != address(0), "Invalid agent address");
        require(_maxPerTx <= _totalAllowance, "Max per tx exceeds total");
        require(_maxPerTx > 0, "Max per tx must be > 0");

        agent = _agent;
        totalAllowance = _totalAllowance;
        remainingAllowance = _totalAllowance;
        maxPerTx = _maxPerTx;

        emit AgentConfigured(_agent, _totalAllowance, _maxPerTx);
    }

    /**
     * @dev Agent makes a payment within the configured limits
     * @param to Recipient address
     * @notice Agent must send CRO with this transaction (msg.value)
     * @notice Payment must be within maxPerTx and remainingAllowance limits
     */
    function agentPay(address payable to, uint256 amount) external onlyAgent {
        require(to != address(0), "Invalid recipient");
        require(amount > 0, "Amount must be > 0");
        require(amount <= maxPerTx, "Exceeds per-tx limit");
        require(amount <= remainingAllowance, "Exceeds allowance");
        require(address(this).balance >= amount, "Insufficient contract balance");

        // Update remaining allowance
        remainingAllowance -= amount;
        
        // Transfer funds to recipient
        (bool success, ) = to.call{value: amount}("");
        require(success, "Transfer failed");

        emit AgentPayment(agent, to, amount);
    }

    /**
     * @dev Revoke agent access immediately
     * @notice Resets all agent permissions and allowances to zero
     */
    function revokeAgent() external onlyOwner {
        require(agent != address(0), "No agent to revoke");
        
        address revokedAgent = agent;
        agent = address(0);
        totalAllowance = 0;
        remainingAllowance = 0;
        maxPerTx = 0;

        emit AgentRevoked(revokedAgent);
    }

    /**
     * @dev Owner can withdraw all funds from the contract
     * @notice Useful for recovering funds or closing the contract
     */
    function withdraw() external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No funds to withdraw");
        
        (bool success, ) = owner.call{value: balance}("");
        require(success, "Withdrawal failed");

        emit FundsWithdrawn(owner, balance);
    }

    /**
     * @dev Owner can withdraw a specific amount
     * @param amount Amount to withdraw in wei
     */
    function withdrawAmount(uint256 amount) external onlyOwner {
        require(amount > 0, "Amount must be > 0");
        require(address(this).balance >= amount, "Insufficient balance");
        
        (bool success, ) = owner.call{value: amount}("");
        require(success, "Withdrawal failed");

        emit FundsWithdrawn(owner, amount);
    }

    /**
     * @dev Receive CRO deposits
     * @notice Anyone can deposit funds to the contract
     */
    receive() external payable {
        emit FundsDeposited(msg.sender, msg.value);
    }

    /**
     * @dev Fallback function to receive CRO
     */
    fallback() external payable {
        emit FundsDeposited(msg.sender, msg.value);
    }

    /**
     * @dev Get contract balance
     * @return Current balance of the contract in wei
     */
    function getBalance() external view returns (uint256) {
        return address(this).balance;
    }

    /**
     * @dev Get comprehensive agent info
     * @return _agent Current agent address
     * @return _totalAllowance Total allowance
     * @return _remainingAllowance Remaining allowance
     * @return _maxPerTx Max per tx
     */
    function getAgentInfo() external view returns (
        address _agent,
        uint256 _totalAllowance,
        uint256 _remainingAllowance,
        uint256 _maxPerTx
    ) {
        return (agent, totalAllowance, remainingAllowance, maxPerTx);
    }

    /**
     * @dev Check if an address is the configured agent
     * @param _address Address to check
     * @return true if address is the agent
     */
    function isAgent(address _address) external view returns (bool) {
        return _address == agent && agent != address(0);
    }

    /**
     * @dev Transfer ownership to a new owner
     * @param newOwner Address of the new owner
     */
    function transferOwnership(address newOwner) external onlyOwner {
        require(newOwner != address(0), "Invalid new owner");
        require(newOwner != owner, "Already owner");
        
        owner = newOwner;
    }
}