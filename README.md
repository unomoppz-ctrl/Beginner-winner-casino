# 🎰 Beginner Winner Casino

A mobile casino app built with React Native featuring Blackjack and Slot games with a **5% house commission system** where you (the house) earn money every time players bet!

## 📱 Features

### Games
- **♠️ Blackjack**: Classic card game with proper dealer logic
  - Hit and Stand mechanics
  - Proper hand value calculation with Aces
  - Win, Lose, and Push outcomes

- **🎰 Slots**: Classic slot machine
  - 3 spinning reels with 4 different symbols
  - Multiple winning combinations
  - Up to 10x multiplier on jackpot!

### House Commission System
- **5% house commission** on every bet placed
- Automatic deduction from winnings
- Track your earnings on the Dashboard
- Your passive income grows with every game played!

### Dashboard
- 📊 Real-time balance tracking
- 💰 House earnings display
- 📈 Total wagered and total won stats
- 📝 Complete game history (last 20 games)
- 🔄 Reset all stats button

### User Experience
- Beautiful casino-themed UI
- Smooth animations and transitions
- Responsive design for all screen sizes
- Input validation for betting
- Game history with timestamps

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- React Native development environment set up

### Installation

1. Clone the repository:
```bash
git clone https://github.com/unomoppz-ctrl/Beginner-winner-casino.git
cd Beginner-winner-casino
```

2. Install dependencies:
```bash
npm install
```

3. For web (using Expo):
```bash
npm run web
```

4. For iOS:
```bash
npm run ios
```

5. For Android:
```bash
npm run android
```

## 📱 App Structure

```
src/
├── screens/
│   ├── BlackjackScreen.js    # Blackjack game UI and logic
│   ├── SlotsScreen.js         # Slots game UI and logic
│   └── DashboardScreen.js     # Stats and house earnings
├── games/
│   ├── BlackjackGame.js       # Blackjack game engine
│   └── SlotsGame.js           # Slots game engine
├── reducers/
│   ├── playerReducer.js       # Redux state management
│   └── index.js
└── store/
    └── index.js               # Redux store configuration
```

## 💰 House Commission Breakdown

### Blackjack
- Player wins: Gets 2x bet minus 5% house cut
- Push (tie): Gets 1x bet minus 5% house cut
- Player loses: House wins the entire bet

### Slots
- 2x Symbol Match: 2x multiplier minus 5% house cut
- 3x Symbol Match: 3x multiplier minus 5% house cut
- Jackpot (⭐⭐⭐): 10x multiplier minus 5% house cut
- No Match: House wins the entire bet

## 🎯 Game Rules

### Blackjack
1. Player and dealer each get 2 cards
2. Player can Hit (add card) or Stand (keep hand)
3. Cards: 2-10 = face value, J/Q/K = 10, A = 1 or 11
4. Bust (>21) = automatic loss
5. Dealer must hit on 16 or less, stand on 17+
6. Highest hand without busting wins

### Slots
1. Place your bet
2. Hit SPIN button
3. Reels spin with random symbols
4. Match symbols to win payouts
5. Payouts automatically credited minus house commission

## 📊 How You Make Money

Every time a player places a bet:
1. Bet amount is deducted from their balance
2. **5% of the bet is automatically added to House Earnings**
3. If player wins, they get payout minus additional 5%
4. If player loses, you keep the entire bet

**Example**: $100 bet
- House gets $5 immediately (5% commission)
- If player wins Blackjack: They get $200 - $10 (5%) = $190
- You make $5 + $10 = $15 total from that bet!

## 🔧 Technologies Used

- **React Native** - Cross-platform mobile development
- **Redux** - State management
- **JavaScript ES6+** - Modern JavaScript
- **React Navigation** - App navigation

## 📝 Future Enhancements

- [ ] Add more games (Roulette, Poker, Craps)
- [ ] Implement real money transactions
- [ ] Add user authentication
- [ ] Implement leaderboards
- [ ] Add sound effects and animations
- [ ] Admin dashboard for house statistics
- [ ] Daily bonuses and promotions
- [ ] Multi-player support
- [ ] Cloud data sync

## ⚠️ Disclaimer

This is a demonstration app for educational purposes. For real money gambling:
- Ensure compliance with local gambling laws
- Implement proper KYC (Know Your Customer) verification
- Add responsible gambling features
- Integrate with licensed payment processors
- Follow all regulatory requirements

## 📄 License

MIT License - feel free to use and modify!

## 🤝 Contributing

Contributions are welcome! Feel free to fork and submit pull requests.

## 💬 Support

Have questions? Open an issue on GitHub!

---

**Happy earning! 💰🎰**
