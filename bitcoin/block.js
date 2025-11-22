// Block definition using CryptoJS (loaded from CDN in index.html)
export default class Block {
  constructor(data = "", previousHash = "") {
    this.index = 0;
    this.timestamp = Date.now().toString();
    this.data = data;
    this.previousHash = previousHash;
    this.hash = this.calculateHash();
    this.number = 0;
  }

  calculateHash() {
    return CryptoJS.SHA256(
      `${this.index}${this.timestamp}${this.data}${this.previousHash}${this.number}`
    ).toString();
  }

  mineBlock(difficulty) {
    const target = "0".repeat(difficulty);
    const startLabel = `mine block #${this.index}`;
    console.time(startLabel);
    while (!this.hash.startsWith(target)) {
      this.number++;
      this.hash = this.calculateHash();
    }
    console.timeEnd(startLabel);
  }
}
