class BlackjackGame {
  constructor() {
    this.deck = this.createDeck();
  }

  createDeck() {
    const suits = ['♠', '♥', '♦', '♣'];
    const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    const deck = [];

    for (let suit of suits) {
      for (let rank of ranks) {
        deck.push(rank + suit);
      }
    }

    // Shuffle deck
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    return deck;
  }

  drawCard() {
    if (this.deck.length < 10) {
      this.deck = this.createDeck();
    }
    return this.deck.pop();
  }

  calculateHand(hand) {
    let value = 0;
    let aces = 0;

    for (let card of hand) {
      const rank = card.slice(0, -1); // Remove suit

      if (rank === 'A') {
        aces += 1;
        value += 11;
      } else if (['J', 'Q', 'K'].includes(rank)) {
        value += 10;
      } else {
        value += parseInt(rank);
      }
    }

    // Adjust for aces
    while (value > 21 && aces > 0) {
      value -= 10;
      aces -= 1;
    }

    return value;
  }

  startGame() {
    const playerHand = [this.drawCard(), this.drawCard()];
    const dealerHand = [this.drawCard(), this.drawCard()];

    return {
      playerHand,
      dealerHand,
    };
  }
}

export default BlackjackGame;
