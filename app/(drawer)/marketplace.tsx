import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const PRIMARY_COLOR = '#0B3108';
const LIGHT_COLOR = '#E6F7E5';

interface Product {
  id: string;
  name: string;
  code: string;
  minAmount: number;
  maxAmount: number;
  minUnits: number;
  maxUnits: number;
  expectedReturn: number;
  duration: string;
  risk: 'Low' | 'Medium' | 'High';
  description: string;
  eligible: boolean;
}

const investmentProducts: Product[] = [
  {
    id: '1',
    name: 'GIRBANA 75577',
    code: 'GRB-001',
    minAmount: 108000,
    maxAmount: 108000,
    minUnits: 6,
    maxUnits: 6,
    expectedReturn: 8.5,
    duration: '1 Year',
    risk: 'Low',
    description: 'Conservative investment product with stable returns',
    eligible: true,
  },
  {
    id: '2',
    name: 'AURA',
    code: 'AUR-002',
    minAmount: 350000,
    maxAmount: 1050000,
    minUnits: 10,
    maxUnits: 30,
    expectedReturn: 12.5,
    duration: '2 Years',
    risk: 'Medium',
    description: 'Balanced investment with moderate growth potential',
    eligible: true,
  },
  {
    id: '3',
    name: 'Premium Plus',
    code: 'PRM-003',
    minAmount: 500000,
    maxAmount: 2000000,
    minUnits: 5,
    maxUnits: 20,
    expectedReturn: 15.0,
    duration: '3 Years',
    risk: 'High',
    description: 'High-growth investment for experienced investors',
    eligible: false,
  },
];

export default function MarketplaceScreen() {
  const router = useRouter();
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);

  const handleSelectProduct = (productId: string) => {
    const product = investmentProducts.find((p) => p.id === productId);
    if (!product?.eligible) {
      Alert.alert(
        'Not Eligible',
        'This product is not available under your current subscription plan.'
      );
      return;
    }
    setSelectedProduct(productId);
    setSelectedAmount(null);
  };

  const handleProceedToURID = () => {
    if (!selectedProduct || !selectedAmount) {
      Alert.alert('Incomplete', 'Please select a product and amount');
      return;
    }

    const product = investmentProducts.find((p) => p.id === selectedProduct);
    Alert.alert(
      'Investment Summary',
      `Product: ${product?.name}\nAmount: ₹${selectedAmount.toLocaleString()}\n\nProceed to URID Generation?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Proceed',
          onPress: () => {
            router.push({
              pathname: '/(drawer)/investment/urid-generation',
              params: {
                productId: selectedProduct,
                amount: selectedAmount,
              },
            });
          },
        },
      ]
    );
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low':
        return '#4CAF50';
      case 'Medium':
        return '#FF9800';
      case 'High':
        return '#FF3B30';
      default:
        return '#999';
    }
  };

  const ProductCard = ({ product }: { product: Product }) => (
    <TouchableOpacity
      style={[
        styles.productCard,
        selectedProduct === product.id && styles.productCardSelected,
        !product.eligible && styles.productCardDisabled,
      ]}
      onPress={() => handleSelectProduct(product.id)}
      activeOpacity={0.7}
      disabled={!product.eligible}
    >
      {!product.eligible && (
        <View style={styles.ineligibleBadge}>
          <Ionicons name="lock-closed" size={16} color="#fff" />
          <Text style={styles.ineligibleText}>Not Eligible</Text>
        </View>
      )}

      <View style={styles.productHeader}>
        <View>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.productCode}>Code: {product.code}</Text>
        </View>
        {product.eligible && (
          <View
            style={[
              styles.checkbox,
              selectedProduct === product.id && styles.checkboxSelected,
            ]}
          >
            {selectedProduct === product.id && (
              <Ionicons name="checkmark" size={16} color="#fff" />
            )}
          </View>
        )}
      </View>

      <Text style={styles.productDescription}>{product.description}</Text>

      <View style={styles.metricsContainer}>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Expected Return</Text>
          <Text style={styles.metricValue}>{product.expectedReturn}%</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Duration</Text>
          <Text style={styles.metricValue}>{product.duration}</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Risk Level</Text>
          <Text style={[styles.metricValue, { color: getRiskColor(product.risk) }]}>
            {product.risk}
          </Text>
        </View>
      </View>

      <View style={styles.detailsContainer}>
        <View style={styles.detailRow}>
          <Ionicons name="cash-outline" size={16} color={PRIMARY_COLOR} />
          <Text style={styles.detailText}>
            ₹{product.minAmount.toLocaleString()} - ₹{product.maxAmount.toLocaleString()}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="layers-outline" size={16} color={PRIMARY_COLOR} />
          <Text style={styles.detailText}>
            {product.minUnits} - {product.maxUnits} units
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const selectedProductData = investmentProducts.find(
    (p) => p.id === selectedProduct
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={[PRIMARY_COLOR, '#1a5c0f']}
        style={styles.headerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={28} color="#fff" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Investment Selection</Text>
          <Text style={styles.headerSubtitle}>Step 6 of Investment Process</Text>
        </View>
      </LinearGradient>

      {/* Progress */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '75%' }]} />
        </View>
        <Text style={styles.progressText}>75% Complete</Text>
      </View>

      {/* Instructions */}
      <View style={styles.instructionCard}>
        <Ionicons name="bulb-outline" size={20} color="#2196F3" />
        <View>
          <Text style={styles.instructionTitle}>Select Investment Product</Text>
          <Text style={styles.instructionText}>
            Choose from available products and specify your investment amount
          </Text>
        </View>
      </View>

      {/* Products List */}
      <View style={styles.productsContainer}>
        <Text style={styles.sectionTitle}>Available Products</Text>
        {investmentProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </View>

      {/* Amount Selection */}
      {selectedProductData && (
        <View style={styles.amountContainer}>
          <Text style={styles.sectionTitle}>Investment Amount</Text>
          <View style={styles.amountRangeCard}>
            <Text style={styles.amountLabel}>
              Range: ₹{selectedProductData.minAmount.toLocaleString()} - ₹
              {selectedProductData.maxAmount.toLocaleString()}
            </Text>
            <View style={styles.amountInputContainer}>
              <Text style={styles.amountCurrency}>₹</Text>
              <TouchableOpacity
                style={styles.amountInput}
                onPress={() => {
                  Alert.prompt(
                    'Enter Investment Amount',
                    `Min: ₹${selectedProductData.minAmount.toLocaleString()}\nMax: ₹${selectedProductData.maxAmount.toLocaleString()}`,
                    (amount) => {
                      const numAmount = parseInt(amount);
                      if (
                        numAmount >= selectedProductData.minAmount &&
                        numAmount <= selectedProductData.maxAmount
                      ) {
                        setSelectedAmount(numAmount);
                      } else {
                        Alert.alert('Invalid Amount', 'Please enter amount within range');
                      }
                    },
                    'plain-text',
                    selectedAmount?.toString() || ''
                  );
                }}
              >
                <Text style={styles.amountInputText}>
                  {selectedAmount
                    ? selectedAmount.toLocaleString()
                    : 'Enter amount'}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Quick Amount Buttons */}
            <View style={styles.quickAmountButtons}>
              {[
                selectedProductData.minAmount,
                Math.floor(
                  (selectedProductData.minAmount + selectedProductData.maxAmount) / 2
                ),
                selectedProductData.maxAmount,
              ].map((amount, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.quickButton,
                    selectedAmount === amount && styles.quickButtonActive,
                  ]}
                  onPress={() => setSelectedAmount(amount)}
                >
                  <Text
                    style={[
                      styles.quickButtonText,
                      selectedAmount === amount && styles.quickButtonTextActive,
                    ]}
                  >
                    ₹{amount.toLocaleString()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      )}

      {/* Summary */}
      {selectedProductData && selectedAmount && (
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Investment Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Product:</Text>
            <Text style={styles.summaryValue}>{selectedProductData.name}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Amount:</Text>
            <Text style={styles.summaryValue}>₹{selectedAmount.toLocaleString()}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Expected Return:</Text>
            <Text style={[styles.summaryValue, { color: '#4CAF50' }]}>
              {selectedProductData.expectedReturn}%
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Duration:</Text>
            <Text style={styles.summaryValue}>{selectedProductData.duration}</Text>
          </View>
        </View>
      )}

      {/* Action Buttons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Text style={styles.cancelButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.submitButton,
            (!selectedProduct || !selectedAmount) && styles.submitButtonDisabled,
          ]}
          onPress={handleProceedToURID}
          disabled={!selectedProduct || !selectedAmount}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={
              selectedProduct && selectedAmount
                ? [PRIMARY_COLOR, '#1a5c0f']
                : ['#ccc', '#999']
            }
            style={styles.gradientButton}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.submitButtonText}>Proceed to Payment</Text>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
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
    paddingTop: 16,
    paddingBottom: 24,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  backButton: {
    paddingTop: 8,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  progressContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: PRIMARY_COLOR,
  },
  progressText: {
    fontSize: 12,
    color: PRIMARY_COLOR,
    fontWeight: '600',
  },
  instructionCard: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  instructionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 4,
  },
  instructionText: {
    fontSize: 13,
    color: '#1976D2',
    lineHeight: 18,
  },
  productsContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
    marginBottom: 12,
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  productCardSelected: {
    borderColor: PRIMARY_COLOR,
    borderWidth: 3,
  },
  productCardDisabled: {
    opacity: 0.6,
  },
  ineligibleBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#FF3B30',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  ineligibleText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
    marginBottom: 4,
  },
  productCode: {
    fontSize: 12,
    color: '#666',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
  },
  productDescription: {
    fontSize: 13,
    color: '#666',
    marginBottom: 12,
    lineHeight: 18,
  },
  metricsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  metricBox: {
    flex: 1,
    backgroundColor: LIGHT_COLOR,
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 11,
    color: PRIMARY_COLOR,
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
  },
  detailsContainer: {
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingTop: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 13,
    color: '#333',
  },
  amountContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  amountRangeCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  amountLabel: {
    fontSize: 13,
    color: '#666',
    marginBottom: 12,
    fontWeight: '500',
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: PRIMARY_COLOR,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  amountCurrency: {
    fontSize: 18,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    paddingVertical: 12,
  },
  amountInputText: {
    fontSize: 16,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  quickAmountButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  quickButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
    alignItems: 'center',
  },
  quickButtonActive: {
    backgroundColor: PRIMARY_COLOR,
  },
  quickButtonText: {
    fontSize: 12,
    color: PRIMARY_COLOR,
    fontWeight: '600',
  },
  quickButtonTextActive: {
    color: '#fff',
  },
  summaryCard: {
    marginHorizontal: 20,
    marginBottom: 24,
    backgroundColor: LIGHT_COLOR,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: PRIMARY_COLOR,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(11, 49, 8, 0.2)',
  },
  summaryLabel: {
    fontSize: 13,
    color: PRIMARY_COLOR,
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  buttonsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: PRIMARY_COLOR,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  submitButton: {
    flex: 1,
    borderRadius: 10,
    overflow: 'hidden',
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  gradientButton: {
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
