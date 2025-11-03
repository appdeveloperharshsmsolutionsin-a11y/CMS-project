import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const PRIMARY_COLOR = '#0B3108';
const LIGHT_COLOR = '#E6F7E5';

export default function InvestorAgreementScreen() {
  const router = useRouter();
  const [scrollPosition, setScrollPosition] = useState(0);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [arn, setArn] = useState('ARN-2025-001234');
  const [timestamp, setTimestamp] = useState(new Date().toLocaleString());

  const agreementText = `
INVESTOR AGREEMENT

This Investment Agreement ("Agreement") is entered into as of ${timestamp} between Jayant Biswas Investments ("Company") and the Investor.

1. INVESTMENT TERMS
1.1 The Investor agrees to invest the selected amount in the selected investment product.
1.2 The investment will be subject to all terms and conditions outlined in this Agreement.
1.3 All investments are subject to market risks and the Investor bears full responsibility.

2. RISK DISCLOSURE
2.1 The Company shall not be liable for any loss of capital or returns.
2.2 Past performance is not indicative of future results.
2.3 Investment returns are not guaranteed.
2.4 Market volatility may affect the investment value.

3. INVESTOR RESPONSIBILITIES
3.1 The Investor acknowledges that they have read and understood this Agreement.
3.2 The Investor confirms that they meet the eligibility criteria for this investment.
3.3 The Investor agrees to provide accurate and complete information.
3.4 The Investor shall comply with all applicable laws and regulations.

4. COMPANY RESPONSIBILITIES
4.1 The Company will manage investments in accordance with industry standards.
4.2 The Company will provide regular updates and statements.
4.3 The Company will maintain the Investor's information confidentially.
4.4 The Company will follow all regulatory requirements.

5. WITHDRAWAL AND REDEMPTION
5.1 Withdrawal requests are subject to the terms of the investment product.
5.2 Redemption may incur charges as specified in the product terms.
5.3 Processing time for redemption is typically 5-7 business days.

6. FEES AND CHARGES
6.1 Investment fees are as disclosed in the product specification.
6.2 Any additional charges will be communicated in advance.
6.3 Fees are subject to change as per regulatory guidelines.

7. CONFIDENTIALITY
7.1 Both parties agree to maintain confidentiality of sensitive information.
7.2 Information may be disclosed only as required by law.

8. DISPUTE RESOLUTION
8.1 Any disputes shall be resolved through arbitration.
8.2 The governing law shall be as per applicable jurisdiction.

9. AMENDMENT OF TERMS
9.1 The Company reserves the right to amend terms with prior notice.
9.2 Continued investment constitutes acceptance of amended terms.

10. TERMINATION
10.1 Either party may terminate this Agreement with written notice.
10.2 Outstanding obligations shall be settled upon termination.

11. GENERAL PROVISIONS
11.1 This Agreement constitutes the entire agreement between parties.
11.2 No modification is valid unless in writing and signed by both parties.
11.3 If any provision is invalid, remaining provisions remain in effect.

12. ACKNOWLEDGMENT
12.1 By signing this Agreement, the Investor acknowledges having read and understood all terms.
12.2 The Investor confirms that they have received independent legal and financial advice.
12.3 The Investor accepts full responsibility for their investment decision.

Effective Date: ${timestamp}
ARN: ${arn}
`;

  const handleScrollEnd = (event: any) => {
    const contentHeight = event.nativeEvent.contentSize.height;
    const scrollHeight = event.nativeEvent.layoutMeasurement.height;
    const currentScroll = event.nativeEvent.contentOffset.y;
    const isNearEnd = currentScroll + scrollHeight >= contentHeight - 100;
    setScrollPosition(isNearEnd ? 100 : Math.round((currentScroll / contentHeight) * 100));
  };

  const handleAgree = () => {
    if (!agreedToTerms) {
      Alert.alert('Agreement Required', 'Please acknowledge the agreement to proceed');
      return;
    }

    Alert.alert(
      'Agreement Accepted',
      `Investor Agreement accepted successfully!\n\nARN: ${arn}\nTimestamp: ${timestamp}\n\nYou can now proceed to Investment Plan Selection.`,
      [
        {
          text: 'Next',
          onPress: () => {
            router.push('/(drawer)/marketplace');
          },
        },
      ]
    );
  };

  const isAgreementRead = scrollPosition >= 90;

  return (
    <View style={styles.container}>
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
          <Text style={styles.headerTitle}>Investor Agreement</Text>
          <Text style={styles.headerSubtitle}>Step 5.2 of Investment Process</Text>
        </View>
      </LinearGradient>

      {/* Progress Indicator */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '70%' }]} />
        </View>
        <Text style={styles.progressText}>70% Complete</Text>
      </View>

      {/* Scroll Progress */}
      <View style={styles.scrollProgressContainer}>
        <View style={styles.scrollProgressBar}>
          <View style={[styles.scrollProgressFill, { width: `${scrollPosition}%` }]} />
        </View>
        <Text style={styles.scrollProgressText}>
          {scrollPosition < 90 ? `Scroll to read (${scrollPosition}%)` : '✓ Agreement read'}
        </Text>
      </View>

      {/* Agreement Content */}
      <ScrollView
        style={styles.agreementContent}
        onScroll={handleScrollEnd}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={true}
      >
        <Text style={styles.agreementText}>{agreementText}</Text>
        <View style={{ height: 20 }} />
      </ScrollView>

      {/* Acknowledgment */}
      <View style={styles.acknowledgmentSection}>
        <View style={styles.checkboxContainer}>
          <TouchableOpacity
            style={styles.checkbox}
            onPress={() => setAgreedToTerms(!agreedToTerms)}
            activeOpacity={0.7}
          >
            <View
              style={[
                styles.checkboxInner,
                agreedToTerms && styles.checkboxInnerChecked,
              ]}
            >
              {agreedToTerms && (
                <Ionicons name="checkmark" size={16} color="#fff" />
              )}
            </View>
          </TouchableOpacity>
          <Text style={styles.acknowledgmentText}>
            I have read and agree to this Investor Agreement
          </Text>
        </View>

        {!isAgreementRead && (
          <View style={styles.warningBox}>
            <Ionicons name="alert-circle" size={20} color="#FF9800" />
            <Text style={styles.warningText}>
              Please scroll and read the entire agreement before proceeding
            </Text>
          </View>
        )}
      </View>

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
            (!agreedToTerms || !isAgreementRead) && styles.submitButtonDisabled,
          ]}
          onPress={handleAgree}
          disabled={!agreedToTerms || !isAgreementRead}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={
              agreedToTerms && isAgreementRead
                ? [PRIMARY_COLOR, '#1a5c0f']
                : ['#ccc', '#999']
            }
            style={styles.gradientButton}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.submitButtonText}>Proceed to Investment</Text>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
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
    paddingVertical: 12,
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
  scrollProgressContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  scrollProgressBar: {
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  scrollProgressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
  },
  scrollProgressText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  agreementContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  agreementText: {
    fontSize: 12,
    color: '#333',
    lineHeight: 20,
    fontFamily: 'Courier New',
  },
  acknowledgmentSection: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  checkbox: {
    paddingTop: 2,
  },
  checkboxInner: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  checkboxInnerChecked: {
    backgroundColor: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
  },
  acknowledgmentText: {
    fontSize: 14,
    color: PRIMARY_COLOR,
    fontWeight: '500',
    flex: 1,
    lineHeight: 20,
  },
  warningBox: {
    flexDirection: 'row',
    backgroundColor: '#FFF3E0',
    borderRadius: 8,
    padding: 12,
    gap: 10,
    alignItems: 'flex-start',
  },
  warningText: {
    fontSize: 12,
    color: '#FF6F00',
    fontWeight: '500',
    flex: 1,
    lineHeight: 18,
  },
  buttonsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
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
