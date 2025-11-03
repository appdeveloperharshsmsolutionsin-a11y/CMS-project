import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const PRIMARY_COLOR = '#0B3108';
const LIGHT_COLOR = '#E6F7E5';

export default function TransactionScreen() {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const transactions = [
    {
      id: '1',
      type: 'buy',
      name: 'GIRBANA 75577',
      date: '2025-11-02',
      time: '10:30 AM',
      amount: 108000,
      units: 6,
      unitPrice: 18000,
      status: 'Completed',
    },
    {
      id: '2',
      type: 'buy',
      name: 'AURA',
      date: '2025-11-01',
      time: '02:15 PM',
      amount: 350000,
      units: 10,
      unitPrice: 35000,
      status: 'Completed',
    },
    {
      id: '3',
      type: 'dividend',
      name: 'Dividend Received',
      date: '2025-10-30',
      time: '11:00 AM',
      amount: 5000,
      status: 'Credited',
    },
    {
      id: '4',
      type: 'sell',
      name: 'Premium Plus',
      date: '2025-10-28',
      time: '03:45 PM',
      amount: 150000,
      units: 1,
      unitPrice: 150000,
      status: 'Completed',
    },
  ];

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'buy':
        return 'arrow-down-circle';
      case 'sell':
        return 'arrow-up-circle';
      case 'dividend':
        return 'gift';
      default:
        return 'swap-horizontal';
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'buy':
        return '#FF6B6B';
      case 'sell':
        return '#4CAF50';
      case 'dividend':
        return '#2196F3';
      default:
        return PRIMARY_COLOR;
    }
  };

  const handleTransactionDetails = (transaction: any) => {
    Alert.alert(
      transaction.name,
      `Date: ${transaction.date}\nTime: ${transaction.time}\nAmount: ₹${transaction.amount.toLocaleString()}\nStatus: ${transaction.status}${transaction.units ? `\nUnits: ${transaction.units}\nUnit Price: ₹${transaction.unitPrice.toLocaleString()}` : ''}`,
      [{ text: 'OK' }]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={[PRIMARY_COLOR, '#1a5c0f']}
        style={styles.headerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <Text style={styles.headerLabel}>Total Transactions</Text>
          <Text style={styles.headerValue}>{transactions.length}</Text>
        </View>
      </LinearGradient>

      {/* Filters */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterButton, selectedFilter === 'all' && styles.filterButtonActive]}
          onPress={() => setSelectedFilter('all')}
        >
          <Text style={[styles.filterText, selectedFilter === 'all' && styles.filterTextActive]}>
            All
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, selectedFilter === 'buy' && styles.filterButtonActive]}
          onPress={() => setSelectedFilter('buy')}
        >
          <Text style={[styles.filterText, selectedFilter === 'buy' && styles.filterTextActive]}>
            Buy
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, selectedFilter === 'sell' && styles.filterButtonActive]}
          onPress={() => setSelectedFilter('sell')}
        >
          <Text style={[styles.filterText, selectedFilter === 'sell' && styles.filterTextActive]}>
            Sell
          </Text>
        </TouchableOpacity>
      </View>

      {/* Transaction List */}
      <View style={styles.transactionContainer}>
        {transactions.map((transaction) => (
          <TouchableOpacity
            key={transaction.id}
            style={styles.transactionCard}
            onPress={() => handleTransactionDetails(transaction)}
            activeOpacity={0.7}
          >
            <View style={styles.transactionLeft}>
              <View
                style={[
                  styles.transactionIcon,
                  {
                    backgroundColor: `${getTransactionColor(transaction.type)}20`,
                  },
                ]}
              >
                <Ionicons
                  name={getTransactionIcon(transaction.type)}
                  size={22}
                  color={getTransactionColor(transaction.type)}
                />
              </View>
              <View style={styles.transactionInfo}>
                <Text style={styles.transactionName}>{transaction.name}</Text>
                <Text style={styles.transactionDate}>
                  {transaction.date} • {transaction.time}
                </Text>
              </View>
            </View>
            <View style={styles.transactionRight}>
              <Text
                style={[
                  styles.transactionAmount,
                  {
                    color:
                      transaction.type === 'sell' || transaction.type === 'dividend'
                        ? '#4CAF50'
                        : '#FF6B6B',
                  },
                ]}
              >
                {transaction.type === 'sell' || transaction.type === 'dividend' ? '+' : '-'}₹
                {transaction.amount.toLocaleString()}
              </Text>
              <Text style={styles.transactionStatus}>{transaction.status}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8faf7',
  },
  headerGradient: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  headerContent: {
    gap: 8,
  },
  headerLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  headerValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 10,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    alignItems: 'center',
  },
  filterButtonActive: {
    backgroundColor: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
  },
  filterText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#fff',
  },
  transactionContainer: {
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 16,
  },
  transactionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  transactionIcon: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  transactionInfo: {
    flex: 1,
  },
  transactionName: {
    fontSize: 15,
    fontWeight: '600',
    color: PRIMARY_COLOR,
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 12,
    color: '#999',
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  transactionStatus: {
    fontSize: 11,
    color: '#999',
  },
});
