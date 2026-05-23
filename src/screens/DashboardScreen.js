import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  FlatList,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

const DashboardScreen = () => {
  const dispatch = useDispatch();
  const { balance, totalWagered, totalWon, houseEarnings, gameHistory } = useSelector(
    (state) => state.player
  );

  const resetAllStats = () => {
    Alert.alert(
      'Reset Game',
      'Are you sure you want to reset all stats and start fresh?',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Yes',
          onPress: () => dispatch({ type: 'RESET_GAME' }),
        },
      ]
    );
  };

  const playerProfit = balance - 1000; // Starting balance is $1000

  const renderHistoryItem = ({ item }) => (
    <View style={styles.historyItem}>
      <View style={styles.historyLeft}>
        <Text style={styles.historyGame}>{item.game}</Text>
        <Text style={styles.historyTime}>{item.timestamp}</Text>
      </View>
      <View style={styles.historyRight}>
        <Text
          style={[
            styles.historyResult,
            { color: item.result === 'WIN' ? '#4CAF50' : '#FF6B6B' },
          ]}
        >
          {item.result}
        </Text>
        <Text style={styles.historyBet}>Bet: ${item.bet}</Text>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📊 DASHBOARD</Text>
      </View>

      <View style={styles.balanceCard}>
        <Text style={styles.label}>Current Balance</Text>
        <Text style={styles.balance}>${balance}</Text>
        <Text
          style={[
            styles.profit,
            { color: playerProfit >= 0 ? '#4CAF50' : '#FF6B6B' },
          ]}
        >
          {playerProfit >= 0 ? '+' : ''}
          ${playerProfit}
        </Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Total Wagered</Text>
          <Text style={styles.statValue}>${totalWagered}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Total Won</Text>
          <Text style={styles.statValue}>${totalWon}</Text>
        </View>
      </View>

      <View style={styles.houseCard}>
        <Text style={styles.houseLabel}>💰 House Earnings (5% commission)</Text>
        <Text style={styles.houseValue}>${houseEarnings.toFixed(2)}</Text>
        <Text style={styles.houseNote}>
          You're making money while players play!
        </Text>
      </View>

      <View style={styles.historySection}>
        <Text style={styles.historyTitle}>Game History (Last 20)</Text>
        {gameHistory.length > 0 ? (
          <FlatList
            data={gameHistory.slice(0, 20)}
            renderItem={renderHistoryItem}
            keyExtractor={(item, idx) => idx.toString()}
            scrollEnabled={false}
          />
        ) : (
          <Text style={styles.emptyHistory}>No games played yet</Text>
        )}
      </View>

      <TouchableOpacity style={styles.resetButton} onPress={resetAllStats}>
        <Text style={styles.resetButtonText}>RESET ALL STATS</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          🎲 Beginner Winner Casino v1.0
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 10,
  },
  header: {
    backgroundColor: '#333',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  balanceCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    borderLeftWidth: 5,
    borderLeftColor: '#4CAF50',
    elevation: 3,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  balance: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  profit: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    flex: 1,
    marginHorizontal: 5,
    elevation: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  houseCard: {
    backgroundColor: '#FFE082',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 3,
  },
  houseLabel: {
    fontSize: 14,
    color: '#333',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  houseValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F57F17',
    marginBottom: 10,
  },
  houseNote: {
    fontSize: 12,
    color: '#555',
    fontStyle: 'italic',
  },
  historySection: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 2,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  historyLeft: {
    flex: 1,
  },
  historyRight: {
    alignItems: 'flex-end',
  },
  historyGame: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  historyTime: {
    fontSize: 12,
    color: '#999',
    marginTop: 3,
  },
  historyResult: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  historyBet: {
    fontSize: 12,
    color: '#666',
    marginTop: 3,
  },
  emptyHistory: {
    textAlign: 'center',
    color: '#999',
    paddingVertical: 20,
  },
  resetButton: {
    backgroundColor: '#ff6b6b',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 5,
    marginBottom: 20,
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  footerText: {
    color: '#999',
    fontSize: 14,
  },
});

export default DashboardScreen;
