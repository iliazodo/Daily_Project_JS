import Block from "./block.js";
import Blockchain from "./blockchain.js";

const mineButton = document.getElementById("mine-btn");
const statusLabel = document.getElementById("status");
const chainList = document.getElementById("chain-list");
const difficultyInput = document.getElementById("difficulty");

const blockchain = new Blockchain();

function appendBlockToList(block) {
  const item = document.createElement("li");
  item.textContent = `#${block.index} | Hash: ${block.hash.slice(0, 18)}... | Nonce: ${block.number}`;
  chainList.prepend(item);
}

appendBlockToList(blockchain.chain[0]);

mineButton.addEventListener("click", () => {
  const difficulty = Math.max(1, Number(difficultyInput.value) || blockchain.difficulty);
  blockchain.difficulty = difficulty;
  statusLabel.textContent = `Mining block ${blockchain.index + 1} (difficulty ${difficulty})...`;
  mineButton.disabled = true;
  requestAnimationFrame(() => {
    const block = new Block(`Block data #${blockchain.index + 1}`);
    blockchain.mine(block);
    statusLabel.textContent = `Block ${block.index} mined!`;
    appendBlockToList(block);
    mineButton.disabled = false;
  });
});
