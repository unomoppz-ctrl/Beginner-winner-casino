import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  TextInput,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import BlackjackGame from '../games/BlackjackGame';

const BlackjackScreen = () => {
  const dispatch = useDispatch();
  const { balance, houseEarnings } = useSelector((state) => state.player);
  const [bet, setBet] = useState('10');
  const [gameState, setGameState] = useState('betting'); // betting, playing, finished
  const [playerHand, setPlayerHand] = useState([]);
  const [dealerHand, setDealerHand] = useState([]);
  const [message, setMessage] = useState('');
  const [gameResult, setGameResult] = useState(null);

  const game = new BlackjackGame();

  const startGame = () => {
    const betAmount = parseInt(bet);
    if (betAmount <= 0 || betAmount > balance) {
      Alert.alert('Invalid Bet', 'Please enter a valid bet amount');
      return;
    }

    // Deduct bet (with 5% house commission)
    dispatch({
      type: 'PLACE_BET',
      payload: betAmount,
    });

    // Initialize game
    const newGame = game.startGame();
    setPlayerHand(newGame.playerHand);
    setDealerHand(newGame.dealerHand);
    setGameState('playing');
    setMessage('Your hand vs Dealer hand');
    setGameResult(null);
  };

  const hit = () => {
    const newPlayerHand = [...playerHand, game.drawCard()];
    setPlayerHand(newPlayerHand);

    const playerValue = game.calculateHand(newPlayerHand);
    if (playerValue > 21) {
      endGame('BUST', newPlayerHand, dealerHand);
    } else if (playerValue === 21) {
      setMessage('You got 21! Stand or Hit?');
    }
  };

  const stand = () => {
    let newDealerHand = [...dealerHand];
    while (game.calculateHand(newDealerHand) < 17) {
      newDealerHand = [...newDealerHand, game.drawCard()];
    }
    setDealerHand(newDealerHand);
    determinWinner(playerHand, newDealerHand);
  };

  const determinWinner = (player, dealer) => {
    const playerValue = game.calculateHand(player);
    const dealerValue = game.calculateHand(dealer);

    if (dealerValue > 21) {
      endGame('WIN', player, dealer);
    } else if (playerValue > dealerValue) {
      endGame('WIN', player, dealer);
    } else if (playerValue === dealerValue) {
      endGame('PUSH', player, dealer);
    } else {
      endGame('LOSE', player, dealer);
    }
  };

  const endGame = (result, player, dealer) => {
    const playerValue = game.calculateHand(player);
    const dealerValue = game.calculateHand(dealer);
    const betAmount = parseInt(bet);
    let winnings = 0;

    if (result === 'WIN') {
      winnings = betAmount * 2 - (betAmount * 0.05); // 5% house cut
      dispatch({ type: 'WIN_BET', payload: winnings });
      setMessage(`You Win! $${winnings}`);
      setGameResult('WIN');
    } else if (result === 'PUSH') {
      winnings = betAmount - (betAmount * 0.05);
      dispatch({ type: 'WIN_BET', payload: winnings });
      setMessage('Push! Money back (minus house cut)');
      setGameResult('PUSH');
    } else if (result === 'BUST') {
      setMessage('You Busted! Dealer Wins');
      setGameResult('LOSE');
    } else {
      setMessage(`Dealer Wins! (${dealerValue} vs ${playerValue})`);
      setGameResult('LOSE');
    }

    dispatch({
      type: 'ADD_GAME_HISTORY',
      payload: {
        game: 'Blackjack',
        result,
        bet: betAmount,
        playerHand: playerValue,
        dealerHand: dealerValue,
        timestamp: new Date().toLocaleTimeString(),
      },
    });

    setGameState('finished');
  };

  const resetGame = () => {
    setGameState('betting');
    setPlayerHand([]);
    setDealerHand([]);
    setMessage('');
    setGameResult(null);
    setBet('10');
  };

  const calculateHandValue = (hand) => game.calculateHand(hand);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🃏 BLACKJACK</Text>
        <View style={styles.infoRow}>
          <Text style={styles.balance}>Balance: ${balance}</Text>
          <Text style={styles.houseEarnings}>House: ${houseEarnings.toFixed(2)}</Text>
        </View>
      </View>

      {gameState === 'betting' && (
        <View style={styles.bettingSection}>
          <Text style={styles.label}>Enter Bet Amount:</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={bet}
            onChangeText={setBet}
            placeholder="Enter amount"
          />
          <TouchableOpacity style={styles.button} onPress={startGame}>
            <Text style={styles.buttonText}>DEAL</Text>
          </TouchableOpacity>
        </View>
      )}

      {gameState !== 'betting' && (
        <View style={styles.gameSection}>
          <View style={styles.dealerSection}>
            <Text style={styles.sectionTitle}>DEALER</Text>
            <View style={styles.cardsContainer}>
              {dealerHand.map((card, idx) => (
                <View key={idx} style={styles.card}>
                  <Text style={styles.cardText}>{card}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.handValue}>
              Value: {calculateHandValue(dealerHand)}
            </Text>
          </View>

          <Text style={styles.message}>{message}</Text>

          <View style={styles.playerSection}>
            <Text style={styles.sectionTitle}>YOUR HAND</Text>
            <View style={styles.cardsContainer}>
              {playerHand.map((card, idx) => (
                <View key={idx} style={styles.card}>
                  <Text style={styles.cardText}>{card}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.handValue}>
              Value: {calculateHandValue(playerHand)}
            </Text>
          </View>

          {gameState === 'playing' && (
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.button} onPress={hit}>
                <Text style={styles.buttonText}>HIT</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={stand}>
                <Text style={styles.buttonText}>STAND</Text>
              </TouchableOpacity>
            </View>
          )}

          {gameState === 'finished' && (
            <TouchableOpacity style={styles.button} onPress={resetGame}>
              <Text style={styles.buttonText}>NEW GAME</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a472a',
    padding: 10,
  },
  header: {
    backgroundColor: '#2d5a3d',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  balance: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
  },
  houseEarnings: {
    color: '#FF9800',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bettingSection: {
    backgroundColor: '#2d5a3d',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  label: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 5,
    marginBottom: 15,
    fontSize: 16,
  },
  gameSection: {
    backgroundColor: '#2d5a3d',
    padding: 20,
    borderRadius: 10,
  },
  sectionTitle: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  cardsContainer: {
    flexDirection: 'row',
    marginBottom: 10,
    flexWrap: 'wrap',
  },
  card: {
    backgroundColor: '#fff',
    width: 60,
    height: 80,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#333',
  },
  cardText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  handValue: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  message: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    marginVertical: 15,
    fontWeight: 'bold',
    minHeight: 25,
  },
  playerSection: {
    marginTop: 20,
  },
  dealerSection: {
    marginBottom: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 5,
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default BlackjackScreen;
