import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  TextInput,
  Animated,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import SlotsGame from '../games/SlotsGame';

const SlotsScreen = () => {
  const dispatch = useDispatch();
  const { balance, houseEarnings } = useSelector((state) => state.player);
  const [bet, setBet] = useState('10');
  const [spinning, setSpinning] = useState(false);
  const [reels, setReels] = useState(['🍎', '🍎', '🍎']);
  const [message, setMessage] = useState('Place your bet and spin!');
  const [winAmount, setWinAmount] = useState(0);
  const game = new SlotsGame();

  const spin = async () => {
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

    setSpinning(true);
    setMessage('SPINNING...');
    setWinAmount(0);

    // Simulate spinning with animation
    for (let i = 0; i < 10; i++) {
      setTimeout(() => {
        const randomReels = [
          game.getRandomSymbol(),
          game.getRandomSymbol(),
          game.getRandomSymbol(),
        ];
        setReels(randomReels);
      }, 100 * i);
    }

    // Final result
    setTimeout(() => {
      const result = game.spin();
      setReels(result.reels);

      if (result.isWin) {
        const totalWin = betAmount * result.multiplier - betAmount * 0.05; // 5% house cut
        setWinAmount(totalWin);
        setMessage(`🎉 YOU WIN! $${totalWin}`);
        dispatch({
          type: 'WIN_BET',
          payload: totalWin,
        });
      } else {
        setMessage('Better luck next time!');
      }

      dispatch({
        type: 'ADD_GAME_HISTORY',
        payload: {
          game: 'Slots',
          result: result.isWin ? 'WIN' : 'LOSE',
          bet: betAmount,
          reels: result.reels.join(' '),
          winAmount: result.isWin ? betAmount * result.multiplier : 0,
          timestamp: new Date().toLocaleTimeString(),
        },
      });

      setSpinning(false);
    }, 1000);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🎰 SLOTS</Text>
        <View style={styles.infoRow}>
          <Text style={styles.balance}>Balance: ${balance}</Text>
          <Text style={styles.houseEarnings}>House: ${houseEarnings.toFixed(2)}</Text>
        </View>
      </View>

      <View style={styles.gameContainer}>
        <View style={styles.reelsContainer}>
          {reels.map((reel, idx) => (
            <View key={idx} style={styles.reel}>
              <Text style={styles.reelSymbol}>{reel}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.message}>{message}</Text>

        {winAmount > 0 && (
          <Text style={styles.winAmount}>+${winAmount}</Text>
        )}
      </View>

      <View style={styles.bettingSection}>
        <Text style={styles.label}>Enter Bet Amount:</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={bet}
          onChangeText={setBet}
          placeholder="Enter amount"
          editable={!spinning}
        />
        <TouchableOpacity
          style={[styles.button, spinning && styles.buttonDisabled]}
          onPress={spin}
          disabled={spinning}
        >
          <Text style={styles.buttonText}>
            {spinning ? 'SPINNING...' : 'SPIN'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.payTable}>
        <Text style={styles.payTableTitle}>PAY TABLE</Text>
        <Text style={styles.payTableRow}>🍎🍎🍎 = 2x Bet</Text>
        <Text style={styles.payTableRow}>🍊🍊🍊 = 2x Bet</Text>
        <Text style={styles.payTableRow}>🍒🍒🍒 = 3x Bet</Text>
        <Text style={styles.payTableRow}>⭐⭐⭐ = 10x Bet (JACKPOT!)</Text>
        <Text style={styles.payTableNote}>House takes 5% of all wins</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    padding: 10,
  },
  header: {
    backgroundColor: '#16213e',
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
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
  },
  houseEarnings: {
    color: '#FF6B6B',
    fontSize: 16,
    fontWeight: 'bold',
  },
  gameContainer: {
    backgroundColor: '#16213e',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  reelsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  reel: {
    width: 80,
    height: 80,
    backgroundColor: '#0f3460',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
    borderWidth: 3,
    borderColor: '#FFD700',
  },
  reelSymbol: {
    fontSize: 40,
  },
  message: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    minHeight: 25,
  },
  winAmount: {
    color: '#FFD700',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  bettingSection: {
    backgroundColor: '#16213e',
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
  button: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 5,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  payTable: {
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  payTableTitle: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  payTableRow: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 8,
  },
  payTableNote: {
    color: '#FF6B6B',
    fontSize: 12,
    marginTop: 10,
    fontStyle: 'italic',
  },
});

export default SlotsScreen;
