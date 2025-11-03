import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const PRIMARY_COLOR = '#0B3108';
const LIGHT_COLOR = '#E6F7E5';

interface SubscriptionPlan {
  id: string;
  name: string;
  code: string;
  fee: number;
  validity: string;
  validityDays: number;
  eligibleProducts: string;
  minUnits: number;
  maxUnits: number;
  conditions: string;
  popular?: boolean;
}

const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: '1',
    name: 'GIRBANA',
    code: '75577',
    fee: 9999,
    validity: '1 Week',
    validityDays: 7,
    eligibleProducts: '16000',
    minUnits: 6,
    maxUnits: 6,
    conditions: 'NA',
  },
  {
    id: '2',
    name: 'AURA',
    code: 'GIRBANA 75577',
    fee: 51000,
    validity: '2 Weeks',
    validityDays: 14,
    eligibleProducts: '1,08,000 and 16000',
    minUnits: 24,
    maxUnits: 48,
    conditions: 'Additionally invest in 3,75,131 plan',
    popular: true,
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleNotification = () => {
    Alert.alert('Notifications', 'No new notifications at the moment');
  };

  const handleAccountStatus = () => {
    Alert.alert(
      'Account Status',
      'Your account is currently inactive. Please select a subscription plan to activate it.',
      [{ text: 'OK' }]
    );
  };

  const handleProceedToPayment = () => {
    if (selectedPlan) {
      const plan = subscriptionPlans.find((p) => p.id === selectedPlan);
      Alert.alert(
        'Proceed to Payment',
        `You selected ${plan?.name} plan for ₹${plan?.fee.toLocaleString()}\n\nDo you want to proceed to payment?`,
        [
          { text: 'Cancel', onPress: () => {}, style: 'cancel' },
          {
            text: 'Proceed',
            onPress: () => {
              Alert.alert('Success', 'Redirecting to payment gateway...');
              // You can add actual payment integration here
            },
            style: 'default',
          },
        ]
      );
    }
  };

  const SubscriptionCard = ({ plan }: { plan: SubscriptionPlan }) => (
    <TouchableOpacity
      style={[
        styles.planCard,
        plan.popular && styles.planCardPopular,
        selectedPlan === plan.id && styles.planCardSelected,
      ]}
      onPress={() => setSelectedPlan(plan.id)}
      activeOpacity={0.7}
    >
      {plan.popular && (
        <View style={styles.popularBadge}>
          <Text style={styles.popularBadgeText}>🌟 Popular</Text>
        </View>
      )}

      <View style={styles.planHeader}>
        <View>
          <Text style={styles.planName}>{plan.name}</Text>
          <Text style={styles.planCode}>Code: {plan.code}</Text>
        </View>
        <TouchableOpacity
          style={[
            styles.checkbox,
            selectedPlan === plan.id && styles.checkboxSelected,
          ]}
          onPress={() => setSelectedPlan(selectedPlan === plan.id ? null : plan.id)}
          activeOpacity={0.8}
        >
          {selectedPlan === plan.id && (
            <Ionicons name="checkmark" size={16} color="#fff" />
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.priceContainer}>
        <Text style={styles.price}>₹{plan.fee.toLocaleString()}</Text>
        <Text style={styles.validity}>{plan.validity}</Text>
      </View>

      <View style={styles.detailsContainer}>
        <View style={styles.detailRow}>
          <Ionicons name="cube-outline" size={18} color={PRIMARY_COLOR} />
          <Text style={styles.detailText}>Products: {plan.eligibleProducts}</Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons name="layers-outline" size={18} color={PRIMARY_COLOR} />
          <Text style={styles.detailText}>
            Units: {plan.minUnits} - {plan.maxUnits}
          </Text>
        </View>

        {plan.conditions !== 'NA' && (
          <View style={styles.conditionBox}>
            <Ionicons name="information-circle-outline" size={16} color={PRIMARY_COLOR} />
            <Text style={styles.conditionText}>{plan.conditions}</Text>
          </View>
        )}
      </View>

      <TouchableOpacity
        style={[
          styles.selectButton,
          selectedPlan === plan.id && styles.selectButtonActive,
        ]}
        onPress={() => setSelectedPlan(selectedPlan === plan.id ? null : plan.id)}
        activeOpacity={0.8}
      >
        <Text
          style={[
            styles.selectButtonText,
            selectedPlan === plan.id && styles.selectButtonTextActive,
          ]}
        >
          {selectedPlan === plan.id ? '✓ Selected' : 'Select Plan'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Section */}
      <LinearGradient
        colors={[PRIMARY_COLOR, '#1a5c0f']}
        style={styles.headerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>Welcome Back!</Text>
              <Text style={styles.userName}>Investor Name</Text>
            </View>
            <TouchableOpacity 
              style={styles.accountStatus}
              onPress={handleAccountStatus}
              activeOpacity={0.7}
            >
              <Ionicons name="alert-circle" size={24} color="#FFC107" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={styles.statusCard}
            onPress={handleAccountStatus}
            activeOpacity={0.8}
          >
            <View style={styles.statusItem}>
              <Text style={styles.statusLabel}>Account Status</Text>
              <Text style={styles.statusValue}>Inactive</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statusItem}>
              <Text style={styles.statusLabel}>Subscription</Text>
              <Text style={styles.statusValue}>Not Active</Text>
            </View>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Alert Section */}
      <View style={styles.alertContainer}>
        <TouchableOpacity 
          style={styles.alert}
          onPress={handleAccountStatus}
          activeOpacity={0.8}
        >
          <Ionicons name="warning" size={20} color="#FF6B6B" />
          <View style={styles.alertContent}>
            <Text style={styles.alertTitle}>Subscription Required</Text>
            <Text style={styles.alertMessage}>
              Complete your subscription to start investing
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#FF6B6B" />
        </TouchableOpacity>
      </View>

      {/* Info Cards */}
      <View style={styles.infoCardsContainer}>
        <TouchableOpacity 
          style={[styles.infoCard, { borderLeftColor: '#4CAF50' }]}
          onPress={() => Alert.alert('Access Duration', 'Your subscription determines how long you can access your investment account and manage your portfolio.')}
          activeOpacity={0.7}
        >
          <Ionicons name="information-circle" size={24} color="#4CAF50" />
          <View style={styles.infoCardContent}>
            <Text style={styles.infoCardTitle}>Access Duration</Text>
            <Text style={styles.infoCardText}>
              Subscription determines your investment access period
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#4CAF50" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.infoCard, { borderLeftColor: '#2196F3' }]}
          onPress={() => Alert.alert('Eligible Products', 'Different subscription plans provide access to different investment products. Higher tier plans unlock more investment opportunities.')}
          activeOpacity={0.7}
        >
          <Ionicons name="shield-checkmark" size={24} color="#2196F3" />
          <View style={styles.infoCardContent}>
            <Text style={styles.infoCardTitle}>Eligible Products</Text>
            <Text style={styles.infoCardText}>
              Plans determine which investment products you can access
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#2196F3" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.infoCard, { borderLeftColor: '#FF9800' }]}
          onPress={() => Alert.alert('Investment Limits', 'Each subscription plan has specific minimum and maximum investment limits along with special conditions for high-value investments.')}
          activeOpacity={0.7}
        >
          <Ionicons name="trending-up" size={24} color="#FF9800" />
          <View style={styles.infoCardContent}>
            <Text style={styles.infoCardTitle}>Investment Limits</Text>
            <Text style={styles.infoCardText}>
              Each plan has specific investment limits and conditions
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#FF9800" />
        </TouchableOpacity>
      </View>

      {/* Subscription Plans Section */}
      <View style={styles.plansSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Subscription Plans</Text>
          <Ionicons name="card-outline" size={24} color={PRIMARY_COLOR} />
        </View>
        <Text style={styles.sectionDescription}>
          Select a plan to activate your investment account
        </Text>

        <View style={styles.plansContainer}>
          {subscriptionPlans.map((plan) => (
            <SubscriptionCard key={plan.id} plan={plan} />
          ))}
        </View>
      </View>

      {/* Features Section */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>What's Included</Text>

        <View style={styles.featuresList}>
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Ionicons name="checkmark-circle" size={20} color="#fff" />
            </View>
            <Text style={styles.featureText}>Access to eligible investment products</Text>
          </View>

          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Ionicons name="checkmark-circle" size={20} color="#fff" />
            </View>
            <Text style={styles.featureText}>Portfolio management tools</Text>
          </View>

          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Ionicons name="checkmark-circle" size={20} color="#fff" />
            </View>
            <Text style={styles.featureText}>Real-time transaction updates</Text>
          </View>

          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Ionicons name="checkmark-circle" size={20} color="#fff" />
            </View>
            <Text style={styles.featureText}>Priority customer support</Text>
          </View>
        </View>
      </View>

      {/* CTA Button */}
      {selectedPlan && (
        <TouchableOpacity 
          style={styles.ctaButton}
          onPress={handleProceedToPayment}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={[PRIMARY_COLOR, '#1a5c0f']}
            style={styles.ctaGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.ctaButtonText}>Proceed to Payment</Text>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
      )}

      {!selectedPlan && (
        <View style={styles.placeholderButton}>
          <Text style={styles.placeholderButtonText}>Select a plan to continue</Text>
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
    gap: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 4,
  },
  accountStatus: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    padding: 16,
  },
  statusItem: {
    flex: 1,
    alignItems: 'center',
  },
  statusLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  statusValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  divider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  alertContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  alert: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFEBEE',
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#C62828',
    marginBottom: 4,
  },
  alertMessage: {
    fontSize: 13,
    color: '#D32F2F',
  },
  infoCardsContainer: {
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    gap: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  infoCardContent: {
    flex: 1,
  },
  infoCardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: PRIMARY_COLOR,
    marginBottom: 4,
  },
  infoCardText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  plansSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
  },
  sectionDescription: {
    fontSize: 13,
    color: '#666',
    marginBottom: 16,
  },
  plansContainer: {
    gap: 16,
  },
  planCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  planCardPopular: {
    borderColor: PRIMARY_COLOR,
    backgroundColor: LIGHT_COLOR,
  },
  planCardSelected: {
    borderColor: PRIMARY_COLOR,
    borderWidth: 3,
    backgroundColor: '#fff',
  },
  popularBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: PRIMARY_COLOR,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  popularBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fff',
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  planName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
    marginBottom: 4,
  },
  planCode: {
    fontSize: 12,
    color: '#666',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
  },
  priceContainer: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
    marginBottom: 4,
  },
  validity: {
    fontSize: 13,
    color: '#666',
  },
  detailsContainer: {
    gap: 12,
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  detailText: {
    fontSize: 13,
    color: '#333',
    flex: 1,
  },
  conditionBox: {
    flexDirection: 'row',
    backgroundColor: LIGHT_COLOR,
    borderRadius: 8,
    padding: 12,
    gap: 8,
  },
  conditionText: {
    fontSize: 12,
    color: PRIMARY_COLOR,
    flex: 1,
    lineHeight: 16,
  },
  selectButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: PRIMARY_COLOR,
    alignItems: 'center',
  },
  selectButtonActive: {
    backgroundColor: PRIMARY_COLOR,
  },
  selectButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  selectButtonTextActive: {
    color: '#fff',
  },
  featuresSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  featuresList: {
    gap: 12,
    marginTop: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featureIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: PRIMARY_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  ctaButton: {
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 12,
    overflow: 'hidden',
  },
  ctaGradient: {
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ctaButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  placeholderButton: {
    marginHorizontal: 20,
    marginBottom: 24,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  placeholderButtonText: {
    fontSize: 14,
    color: '#999',
    fontWeight: '600',
  },
});
