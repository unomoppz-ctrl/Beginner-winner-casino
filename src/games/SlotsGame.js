class SlotsGame {
  constructor() {
    this.symbols = ['🍎', '🍊', '🍒', '⭐'];
    this.payouts = {
      '🍎🍎🍎': 2,
      '🍊🍊🍊': 2,
      '🍒🍒🍒': 3,
      '⭐⭐⭐': 10,
    };
  }

  getRandomSymbol() {
    return this.symbols[Math.floor(Math.random() * this.symbols.length)];
  }

  spin() {
    const reels = [
      this.getRandomSymbol(),
      this.getRandomSymbol(),
      this.getRandomSymbol(),
    ];

    const reelsKey = reels.join('');
    const multiplier = this.payouts[reelsKey];

    return {
      reels,
      isWin: multiplier !== undefined,
      multiplier: multiplier || 0,
    };
  }
}

export default SlotsGame;
