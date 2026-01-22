// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SpendingLimitWallet {
    address public owner;
    address public agent;
    uint256 public maxPerTx;

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    modifier onlyAgent() {
        require(msg.sender == agent, "Not agent");
        _;
    }

    function setAgent(address _agent, uint256 _maxPerTx) external onlyOwner {
        agent = _agent;
        maxPerTx = _maxPerTx;
    }

    function revokeAgent() external onlyOwner {
        agent = address(0);
        maxPerTx = 0;
    }

    function agentPay(address payable to) external payable onlyAgent {
        require(msg.value <= maxPerTx, "Exceeds spending limit");
        to.transfer(msg.value);
    }

    receive() external payable {}
}
