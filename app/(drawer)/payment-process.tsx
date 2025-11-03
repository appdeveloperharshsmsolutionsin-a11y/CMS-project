import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Share,
  Clipboard,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';

const PRIMARY_COLOR = '#0B3108';
const LIGHT_COLOR = '#E6F7E5';

interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  description: string;
  estimatedTime: string;
  charges: string;
}

const paymentMethods: PaymentMethod[] = [
  {
    id: 'gpay',
    name: 'Google Pay',
    icon: 'logo-google',
    description: 'Instant payment via Google Pay',
    estimatedTime: 'Instant',
    charges: 'Free',
  },
  {
    id: 'phonepe',
    name: 'PhonePe',
    icon: 'phone-portrait',
    description: 'Quick payment via PhonePe',
    estimatedTime: 'Instant',
    charges: 'Free',
  },
  {
    id: 'neft',
    name: 'NEFT Transfer',
    icon: 'swap-horizontal',
    description: 'Bank transfer via NEFT',
    estimatedTime: '2-4 Hours',
    charges: 'Free',
  },
  {
    id: 'cash',
    name: 'Cash Payment',
    icon: 'cash',
    description: 'Pay directly at our office',
    estimatedTime: 'Immediate',
    charges: 'Free',
  },
];

type PaymentStage = 'urid' | 'payment' | 'confirmation';

export default function PaymentProcessScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [currentStage, setCurrentStage] = useState<PaymentStage>('urid');
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'success' | 'failed'>(
    'pending'
  );
  const [copied, setCopied] = useState(false);

  const productName = params.productName || 'AURA';
  const investmentAmount = params.amount || '51,000';
  const arn = 'ARN-2025-001234';
  const timestamp = new Date().toLocaleString();

  // Generate URID
  const generateURID = () => {
    const productId = params.productId || '2';
    const random = Math.floor(Math.random() * 10000);
    return `URID-${arn}-${productId}-${Date.now()}-${random}`;
  };

  const urid = generateURID();

  // Simulate payment processing
  useEffect(() => {
    if (currentStage === 'confirmation') {
      const timer = setTimeout(() => {
        setPaymentStatus('success');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentStage]);

  // URID Stage Handlers
  const handleCopyURID = async () => {
    await Clipboard.setString(urid);
    setCopied(true);
    Alert.alert('Copied', 'URID copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareURID = async () => {
    try {
      await Share.share({
        message: `My Investment URID: ${urid}\n\nProduct: ${productName}\nAmount: ₹${investmentAmount}\n\nPlease mention this URID during payment.`,
        title: 'Investment URID',
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share URID');
    }
  };

  const handleSendEmail = () => {
    Alert.alert(
      'Send URID via Email',
      `Email will be sent to: user@jayantbiswas.com\n\nURID: ${urid}`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send',
          onPress: () => Alert.alert('Success', 'URID has been sent to your email'),
        },
      ]
    );
  };

  const handleSendSMS = () => {
    Alert.alert(
      'Send URID via SMS',
      `SMS will be sent to: +91 98765 43210`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send',
          onPress: () => Alert.alert('Success', 'URID has been sent via SMS'),
        },
      ]
    );
  };

  // Payment Stage Handlers
  const handleSelectPayment = (methodId: string) => {
    setSelectedPayment(methodId);
  };

  const handleProceedToPayment = () => {
    if (!selectedPayment) {
      Alert.alert('Select Payment Method', 'Please select a payment method to proceed');
      return;
    }
    setCurrentStage('confirmation');
  };

  // Confirmation Stage Handlers
  const handleDownloadReceipt = () => {
    Alert.alert('Download Receipt', 'Receipt is being downloaded...', [
      {
        text: 'OK',
        onPress: () => Alert.alert('Success', 'Receipt downloaded successfully!'),
      },
    ]);
  };

  const handleViewDetails = () => {
    const selectedMethod = paymentMethods.find((m) => m.id === selectedPayment);
    Alert.alert(
      'Payment Details',
      `Payment Method: ${selectedMethod?.name}\nAmount: ₹${investmentAmount}\nURID: ${urid}\nProduct: ${productName}\nStatus: ${paymentStatus.toUpperCase()}`,
      [{ text: 'OK' }]
    );
  };

  const handleContinue = () => {
    Alert.alert('Investment Confirmed', 'Your investment has been successfully registered.', [
      {
        text: 'Go to Portfolio',
        onPress: () => router.replace('/(drawer)/(tabs)/portfolio'),
      },
    ]);
  };

  const getProgressAndSubtitle = () => {
    switch (currentStage) {
      case 'urid':
        return { progress: 85, subtitle: 'Step 7: Payment Reference' };
      case 'payment':
        return { progress: 90, subtitle: 'Step 8: Select Payment Method' };
      case 'confirmation':
        return {
          progress: 95,
          subtitle:
            paymentStatus === 'success'
              ? 'Step 9: Payment Confirmed'
              : 'Processing Payment...',
        };
      default:
        return { progress: 85, subtitle: 'Payment Process' };
    }
  };

  const { progress, subtitle } = getProgressAndSubtitle();

  return (
    <View style={styles.container}>
      {/* Custom Header - No PageHeader Component */}
      <LinearGradient
        colors={[PRIMARY_COLOR, '#1a5c0f']}
        style={styles.headerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>

          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Payment Process</Text>
            <Text style={styles.headerSubtitle}>{subtitle}</Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>{progress}% Complete</Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* ===== STAGE 1: URID GENERATION ===== */}
        {currentStage === 'urid' && (
          <>
            {/* Info Card */}
            <View style={styles.infoBox}>
              <Ionicons name="information-circle" size={20} color="#2196F3" />
              <Text style={styles.infoText}>
                Your unique URID has been generated. Please save and use this reference
                during payment.
              </Text>
            </View>

            {/* URID Display Card */}
            <View style={styles.uridSection}>
              <Text style={styles.sectionTitle}>Your Unique Reference ID (URID)</Text>

              <View style={styles.uridCard}>
                <View style={styles.uridHeader}>
                  <Ionicons name="key" size={24} color={PRIMARY_COLOR} />
                  <Text style={styles.uridLabel}>URID</Text>
                </View>

                <View style={styles.uridValueContainer}>
                  <Text style={styles.uridValue}>{urid}</Text>
                  <TouchableOpacity
                    style={styles.copyButton}
                    onPress={handleCopyURID}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name={copied ? 'checkmark' : 'copy'}
                      size={20}
                      color="#fff"
                    />
                  </TouchableOpacity>
                </View>

                <View style={styles.uridMeta}>
                  <View style={styles.metaItem}>
                    <Text style={styles.metaLabel}>Generated</Text>
                    <Text style={styles.metaValue}>{timestamp}</Text>
                  </View>
                  <View style={styles.divider} />
                  <View style={styles.metaItem}>
                    <Text style={styles.metaLabel}>ARN</Text>
                    <Text style={styles.metaValue}>{arn}</Text>
                  </View>
                </View>
              </View>

              {/* Share Actions */}
              <View style={styles.shareContainer}>
                <TouchableOpacity
                  style={styles.shareButton}
                  onPress={handleShareURID}
                  activeOpacity={0.7}
                >
                  <Ionicons name="share-social" size={20} color={PRIMARY_COLOR} />
                  <Text style={styles.shareButtonText}>Share</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.shareButton}
                  onPress={handleSendEmail}
                  activeOpacity={0.7}
                >
                  <Ionicons name="mail" size={20} color={PRIMARY_COLOR} />
                  <Text style={styles.shareButtonText}>Email</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.shareButton}
                  onPress={handleSendSMS}
                  activeOpacity={0.7}
                >
                  <Ionicons name="chatbox" size={20} color={PRIMARY_COLOR} />
                  <Text style={styles.shareButtonText}>SMS</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Investment Details */}
            <View style={styles.detailsSection}>
              <Text style={styles.sectionTitle}>Investment Details</Text>

              <View style={styles.detailsCard}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Product</Text>
                  <Text style={styles.detailValue}>{productName}</Text>
                </View>
                <View style={styles.detailsDivider} />

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Investment Amount</Text>
                  <Text style={[styles.detailValue, { color: '#4CAF50' }]}>
                    ₹{investmentAmount}
                  </Text>
                </View>
              </View>
            </View>

            {/* Important Notes */}
            <View style={styles.notesSection}>
              <Text style={styles.sectionTitle}>Important Notes</Text>

              <View style={styles.noteItem}>
                <View style={styles.noteBullet}>
                  <Text style={styles.bulletNumber}>1</Text>
                </View>
                <Text style={styles.noteText}>Save this URID - you'll need it during payment</Text>
              </View>

              <View style={styles.noteItem}>
                <View style={styles.noteBullet}>
                  <Text style={styles.bulletNumber}>2</Text>
                </View>
                <Text style={styles.noteText}>Use the exact amount: ₹{investmentAmount}</Text>
              </View>

              <View style={styles.noteItem}>
                <View style={styles.noteBullet}>
                  <Text style={styles.bulletNumber}>3</Text>
                </View>
                <Text style={styles.noteText}>Payment must be made within 24 hours</Text>
              </View>

              <View style={styles.noteItem}>
                <View style={styles.noteBullet}>
                  <Text style={styles.bulletNumber}>4</Text>
                </View>
                <Text style={styles.noteText}>Mention URID as reference during payment</Text>
              </View>
            </View>
          </>
        )}

        {/* ===== STAGE 2: PAYMENT OPTIONS ===== */}
        {currentStage === 'payment' && (
          <>
            {/* Payment Amount Summary */}
            <View style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Amount to Pay</Text>
                <Text style={styles.summaryAmount}>₹{investmentAmount}</Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Reference (URID)</Text>
                <Text style={styles.summaryURID} numberOfLines={1}>
                  {urid.substring(0, 20)}...
                </Text>
              </View>
            </View>

            {/* Payment Methods */}
            <View style={styles.methodsContainer}>
              <Text style={styles.sectionTitle}>Choose Payment Method</Text>

              {paymentMethods.map((method) => (
                <TouchableOpacity
                  key={method.id}
                  style={[
                    styles.methodCard,
                    selectedPayment === method.id && styles.methodCardSelected,
                  ]}
                  onPress={() => handleSelectPayment(method.id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.methodLeft}>
                    <View
                      style={[
                        styles.methodIcon,
                        selectedPayment === method.id && styles.methodIconSelected,
                      ]}
                    >
                      <Ionicons name={method.icon as any} size={28} color={PRIMARY_COLOR} />
                    </View>
                    <View style={styles.methodInfo}>
                      <Text style={styles.methodName}>{method.name}</Text>
                      <Text style={styles.methodDescription}>{method.description}</Text>
                      <View style={styles.methodMeta}>
                        <View style={styles.metaItemSmall}>
                          <Ionicons name="time-outline" size={12} color="#999" />
                          <Text style={styles.metaText}>{method.estimatedTime}</Text>
                        </View>
                        <View style={styles.metaItemSmall}>
                          <Ionicons name="cash-outline" size={12} color="#999" />
                          <Text style={styles.metaText}>{method.charges}</Text>
                        </View>
                      </View>
                    </View>
                  </View>

                  <View
                    style={[
                      styles.checkbox,
                      selectedPayment === method.id && styles.checkboxChecked,
                    ]}
                  >
                    {selectedPayment === method.id && (
                      <Ionicons name="checkmark" size={18} color="#fff" />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            {/* Payment Instructions */}
            <View style={styles.instructionsContainer}>
              <Text style={styles.sectionTitle}>Payment Instructions</Text>

              <View style={styles.instructionCard}>
                <View style={styles.instructionStep}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>1</Text>
                  </View>
                  <Text style={styles.instructionText}>Enter exactly ₹{investmentAmount}</Text>
                </View>

                <View style={styles.instructionStep}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>2</Text>
                  </View>
                  <Text style={styles.instructionText}>
                    Add this URID as reference: {urid.substring(0, 15)}...
                  </Text>
                </View>

                <View style={styles.instructionStep}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>3</Text>
                  </View>
                  <Text style={styles.instructionText}>Complete the payment</Text>
                </View>
              </View>
            </View>

            {/* Important Note */}
            <View style={styles.noteContainer}>
              <View style={styles.noteBox}>
                <Ionicons name="alert-circle" size={20} color="#FF9800" />
                <Text style={styles.noteText}>
                  Payment must be completed within 24 hours. After that, this reference will
                  expire.
                </Text>
              </View>
            </View>
          </>
        )}

        {/* ===== STAGE 3: PAYMENT CONFIRMATION ===== */}
        {currentStage === 'confirmation' && (
          <>
            {/* Status Illustration */}
            <View style={styles.statusContainer}>
              {paymentStatus === 'pending' && (
                <View style={styles.loadingContainer}>
                  <View style={styles.spinner} />
                  <Text style={styles.statusText}>Processing Payment...</Text>
                </View>
              )}

              {paymentStatus === 'success' && (
                <LinearGradient
                  colors={['#4CAF50', '#45a049']}
                  style={styles.successContainer}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={styles.successIcon}>
                    <Ionicons name="checkmark-circle" size={80} color="#fff" />
                  </View>
                  <Text style={styles.successTitle}>Payment Successful!</Text>
                  <Text style={styles.successSubtitle}>
                    Your investment has been confirmed
                  </Text>
                </LinearGradient>
              )}
            </View>

            {paymentStatus === 'success' && (
              <>
                {/* Transaction Details */}
                <View style={styles.detailsSection}>
                  <Text style={styles.sectionTitle}>Transaction Details</Text>

                  <View style={styles.detailsCard}>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Transaction ID</Text>
                      <Text style={styles.detailValue}>TXN-{Date.now()}</Text>
                    </View>
                    <View style={styles.detailsDivider} />

                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Amount</Text>
                      <Text style={[styles.detailValue, { color: '#4CAF50' }]}>
                        ₹{investmentAmount}
                      </Text>
                    </View>
                    <View style={styles.detailsDivider} />

                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>URID</Text>
                      <Text style={styles.detailValue} numberOfLines={1}>
                        {urid.substring(0, 25)}...
                      </Text>
                    </View>
                    <View style={styles.detailsDivider} />

                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Product</Text>
                      <Text style={styles.detailValue}>{productName}</Text>
                    </View>
                  </View>
                </View>

                {/* What's Next */}
                <View style={styles.nextSection}>
                  <Text style={styles.sectionTitle}>What's Next?</Text>

                  <View style={styles.nextItem}>
                    <View style={styles.nextNumber}>
                      <Text style={styles.nextNumberText}>1</Text>
                    </View>
                    <Text style={styles.nextText}>Check your email for confirmation</Text>
                  </View>

                  <View style={styles.nextItem}>
                    <View style={styles.nextNumber}>
                      <Text style={styles.nextNumberText}>2</Text>
                    </View>
                    <Text style={styles.nextText}>Units will be credited within 24 hours</Text>
                  </View>

                  <View style={styles.nextItem}>
                    <View style={styles.nextNumber}>
                      <Text style={styles.nextNumberText}>3</Text>
                    </View>
                    <Text style={styles.nextText}>View your investment in portfolio</Text>
                  </View>
                </View>

                {/* Action Buttons */}
                <View style={styles.buttonsContainerHorizontal}>
                  <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={handleDownloadReceipt}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="download" size={20} color={PRIMARY_COLOR} />
                    <Text style={styles.secondaryButtonText}>Receipt</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={handleViewDetails}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="information-circle" size={20} color={PRIMARY_COLOR} />
                    <Text style={styles.secondaryButtonText}>Details</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </>
        )}

        <View style={{ height: 30 }} />
      </ScrollView>

      {/* Bottom Action Buttons */}
      <View style={styles.bottomButtonsContainer}>
        {currentStage === 'urid' && (
          <TouchableOpacity
            style={styles.nextButton}
            onPress={() => setCurrentStage('payment')}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={[PRIMARY_COLOR, '#1a5c0f']}
              style={styles.gradientButton}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.buttonText}>Next: Select Payment Method</Text>
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
        )}

        {currentStage === 'payment' && (
          <>
            <TouchableOpacity
              style={styles.headerBackButton}
              onPress={() => setCurrentStage('urid')}
              activeOpacity={0.8}
            >
              <Text style={styles.backButtonText}>Back</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.nextButton, !selectedPayment && styles.nextButtonDisabled]}
              onPress={handleProceedToPayment}
              disabled={!selectedPayment}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={
                  selectedPayment
                    ? [PRIMARY_COLOR, '#1a5c0f']
                    : ['#ccc', '#999']
                }
                style={styles.gradientButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.buttonText}>Process Payment</Text>
                <Ionicons name="arrow-forward" size={20} color="#fff" />
              </LinearGradient>
            </TouchableOpacity>
          </>
        )}

        {currentStage === 'confirmation' && paymentStatus === 'success' && (
          <TouchableOpacity
            style={styles.nextButton}
            onPress={handleContinue}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={[PRIMARY_COLOR, '#1a5c0f']}
              style={styles.gradientButton}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.buttonText}>Go to Portfolio</Text>
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8faf7',
  },
  // Header Styles
  headerGradient: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 16,
  },
  headerBackButton: {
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
    gap: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#fff',
  },
  progressText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  // URID Stage Styles
  infoBox: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginVertical: 20,
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 14,
    gap: 12,
    alignItems: 'flex-start',
  },
  infoText: {
    fontSize: 13,
    color: '#1976D2',
    flex: 1,
    lineHeight: 18,
  },
  uridSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
    marginBottom: 12,
  },
  uridCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: LIGHT_COLOR,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  uridHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  uridLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  uridValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: LIGHT_COLOR,
    borderRadius: 10,
  },
  uridValue: {
    fontSize: 16,
    fontWeight: '700',
    color: PRIMARY_COLOR,
    flex: 1,
    fontFamily: 'monospace',
  },
  copyButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: PRIMARY_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uridMeta: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flex: 1,
  },
  metaLabel: {
    fontSize: 11,
    color: '#999',
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 13,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  divider: {
    width: 1,
    backgroundColor: '#e0e0e0',
  },
  shareContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  shareButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: PRIMARY_COLOR,
    backgroundColor: '#fff',
  },
  shareButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  detailsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  detailsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  detailsDivider: {
    height: 1,
    backgroundColor: '#e0e0e0',
  },
  notesSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  noteItem: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  noteBullet: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: LIGHT_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  bulletNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
  },
  noteText: {
    flex: 1,
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    paddingTop: 6,
  },
  // Payment Stage Styles
  summaryCard: {
    marginHorizontal: 20,
    marginVertical: 16,
    backgroundColor: LIGHT_COLOR,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: PRIMARY_COLOR,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  summaryLabel: {
    fontSize: 13,
    color: PRIMARY_COLOR,
  },
  summaryAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
  },
  summaryURID: {
    fontSize: 12,
    color: PRIMARY_COLOR,
    fontWeight: '500',
    maxWidth: '60%',
    fontFamily: 'monospace',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: 'rgba(11, 49, 8, 0.2)',
    marginVertical: 8,
  },
  methodsContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  methodCardSelected: {
    borderColor: PRIMARY_COLOR,
    borderWidth: 3,
    backgroundColor: 'rgba(11, 49, 8, 0.02)',
  },
  methodLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  methodIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: LIGHT_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
  },
  methodIconSelected: {
    backgroundColor: PRIMARY_COLOR,
  },
  methodInfo: {
    flex: 1,
  },
  methodName: {
    fontSize: 15,
    fontWeight: '600',
    color: PRIMARY_COLOR,
    marginBottom: 2,
  },
  methodDescription: {
    fontSize: 12,
    color: '#999',
    marginBottom: 6,
  },
  methodMeta: {
    flexDirection: 'row',
    gap: 12,
  },
  metaItemSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    color: '#999',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  checkboxChecked: {
    backgroundColor: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
  },
  instructionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  instructionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  instructionStep: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: LIGHT_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  stepNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
  },
  instructionText: {
    fontSize: 13,
    color: '#666',
    flex: 1,
    lineHeight: 18,
    paddingTop: 6,
  },
  noteContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  noteBox: {
    flexDirection: 'row',
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    padding: 14,
    gap: 12,
    alignItems: 'flex-start',
  },
  // Confirmation Stage Styles
  statusContainer: {
    marginVertical: 20,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  spinner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 4,
    borderColor: '#e0e0e0',
    borderTopColor: PRIMARY_COLOR,
    marginBottom: 16,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  successContainer: {
    marginHorizontal: 20,
    borderRadius: 20,
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  successIcon: {
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  nextSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  nextItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  nextNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: LIGHT_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  nextNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
  },
  nextText: {
    fontSize: 13,
    color: '#666',
    flex: 1,
    lineHeight: 18,
    paddingTop: 6,
  },
  buttonsContainerHorizontal: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 16,
  },
  secondaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: PRIMARY_COLOR,
    backgroundColor: '#fff',
  },
  secondaryButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  // Bottom Buttons
  bottomButtonsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  backButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: PRIMARY_COLOR,
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  nextButton: {
    flex: 1,
    borderRadius: 10,
    overflow: 'hidden',
  },
  nextButtonDisabled: {
    opacity: 0.6,
  },
  gradientButton: {
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
