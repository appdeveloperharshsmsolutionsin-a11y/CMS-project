import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const PRIMARY_COLOR = '#0B3108';
const LIGHT_COLOR = '#E6F7E5';

export default function PortfolioScreen() {
  const [selectedTab, setSelectedTab] = useState('overview');

  const portfolioStats = {
    totalInvestment: 2500000,
    currentValue: 2750000,
    totalGain: 250000,
    gainPercent: 10,
    todayGain: 15000,
  };

  const holdings = [
    {
      id: '1',
      name: 'GIRBANA 75577',
      quantity: 6,
      unitPrice: 18000,
      totalValue: 108000,
      gain: 8000,
      gainPercent: 8.5,
    },
    {
      id: '2',
      name: 'AURA',
      quantity: 30,
      unitPrice: 35000,
      totalValue: 1050000,
      gain: 105000,
      gainPercent: 11.1,
    },
    {
      id: '3',
      name: 'Premium Plus',
      quantity: 12,
      unitPrice: 100000,
      totalValue: 1200000,
      gain: 120000,
      gainPercent: 11.1,
    },
  ];

  const handleViewDetails = (holding: any) => {
    Alert.alert(
      holding.name,
      `Quantity: ${holding.quantity}\nUnit Price: ₹${holding.unitPrice.toLocaleString()}\nTotal Value: ₹${holding.totalValue.toLocaleString()}\nGain: ₹${holding.gain.toLocaleString()} (+${holding.gainPercent}%)`,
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
          <Text style={styles.headerLabel}>Portfolio Value</Text>
          <Text style={styles.headerValue}>₹{portfolioStats.currentValue.toLocaleString()}</Text>
          <View style={styles.gainContainer}>
            <Ionicons name="trending-up" size={18} color="#4CAF50" />
            <Text style={styles.gainText}>
              ₹{portfolioStats.totalGain.toLocaleString()} (+{portfolioStats.gainPercent}%)
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Total Invested</Text>
          <Text style={styles.statValue}>₹{portfolioStats.totalInvestment.toLocaleString()}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Today's Gain</Text>
          <Text style={[styles.statValue, { color: '#4CAF50' }]}>
            +₹{portfolioStats.todayGain.toLocaleString()}
          </Text>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'overview' && styles.tabActive]}
          onPress={() => setSelectedTab('overview')}
        >
          <Text style={[styles.tabText, selectedTab === 'overview' && styles.tabTextActive]}>
            Overview
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'holdings' && styles.tabActive]}
          onPress={() => setSelectedTab('holdings')}
        >
          <Text style={[styles.tabText, selectedTab === 'holdings' && styles.tabTextActive]}>
            Holdings
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'performance' && styles.tabActive]}
          onPress={() => setSelectedTab('performance')}
        >
          <Text style={[styles.tabText, selectedTab === 'performance' && styles.tabTextActive]}>
            Performance
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      {selectedTab === 'overview' && (
        <View style={styles.contentContainer}>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Portfolio Summary</Text>
              <Ionicons name="pie-chart" size={24} color={PRIMARY_COLOR} />
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Holdings:</Text>
              <Text style={styles.summaryValue}>{holdings.length} investments</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Diversity:</Text>
              <Text style={styles.summaryValue}>Well Diversified</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Risk Level:</Text>
              <Text style={styles.summaryValue}>Medium</Text>
            </View>
          </View>
        </View>
      )}

      {selectedTab === 'holdings' && (
        <View style={styles.contentContainer}>
          {holdings.map((holding) => (
            <TouchableOpacity
              key={holding.id}
              style={styles.holdingCard}
              onPress={() => handleViewDetails(holding)}
              activeOpacity={0.7}
            >
              <View style={styles.holdingHeader}>
                <View>
                  <Text style={styles.holdingName}>{holding.name}</Text>
                  <Text style={styles.holdingQty}>Qty: {holding.quantity}</Text>
                </View>
                <View style={styles.holdingRight}>
                  <Text style={styles.holdingValue}>
                    ₹{holding.totalValue.toLocaleString()}
                  </Text>
                  <Text style={[styles.holdingGain, { color: '#4CAF50' }]}>
                    +{holding.gainPercent}%
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {selectedTab === 'performance' && (
        <View style={styles.contentContainer}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Performance Metrics</Text>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>1 Month Return</Text>
              <Text style={styles.metricValue}>+8.5%</Text>
            </View>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>3 Month Return</Text>
              <Text style={styles.metricValue}>+12.3%</Text>
            </View>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>6 Month Return</Text>
              <Text style={styles.metricValue}>+15.7%</Text>
            </View>
          </View>
        </View>
      )}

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
  gainContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  gainText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#e0e0e0',
  },
  tabActive: {
    borderBottomColor: PRIMARY_COLOR,
  },
  tabText: {
    fontSize: 14,
    color: '#999',
    fontWeight: '600',
  },
  tabTextActive: {
    color: PRIMARY_COLOR,
  },
  contentContainer: {
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  holdingCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  holdingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  holdingName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
    marginBottom: 4,
  },
  holdingQty: {
    fontSize: 12,
    color: '#999',
  },
  holdingRight: {
    alignItems: 'flex-end',
  },
  holdingValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
    marginBottom: 4,
  },
  holdingGain: {
    fontSize: 12,
    fontWeight: '600',
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  metricLabel: {
    fontSize: 14,
    color: '#666',
  },
  metricValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
});
