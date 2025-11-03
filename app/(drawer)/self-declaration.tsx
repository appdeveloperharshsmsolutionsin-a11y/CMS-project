import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const PRIMARY_COLOR = '#0B3108';
const LIGHT_COLOR = '#E6F7E5';

export default function SelfDeclarationScreen() {
  const router = useRouter();
  const [declarations, setDeclarations] = useState({
    investmentKnowledge: false,
    riskAcknowledgment: false,
    financialSituation: false,
    investmentObjective: false,
    taxCompliance: false,
    allTermsAccepted: false,
  });

  const [arn, setArn] = useState('ARN-2025-001234');
  const [timestamp, setTimestamp] = useState(new Date().toLocaleString());

  const declarationItems: Array<{
    key: keyof typeof declarations;
    title: string;
    description: string;
    icon: string;
  }> = [
      {
        key: 'investmentKnowledge',
        title: 'Investment Knowledge',
        description: 'I declare that I have sufficient knowledge and experience in making investment decisions.',
        icon: 'book-outline',
      },
    {
      key: 'riskAcknowledgment',
      title: 'Risk Acknowledgment',
      description: 'I acknowledge that all investments carry risk including loss of capital. I am willing to accept this risk.',
      icon: 'alert-circle-outline',
    },
    {
      key: 'financialSituation',
      title: 'Financial Situation',
      description: 'I confirm that my financial situation allows me to invest the proposed amount without affecting my essential expenses.',
      icon: 'wallet-outline',
    },
    {
      key: 'investmentObjective',
      title: 'Investment Objective',
      description: 'I have a clear investment objective and this investment aligns with my financial goals.',
      icon: 'target-outline',
    },
    {
      key: 'taxCompliance',
      title: 'Tax Compliance',
      description: 'I declare that all information provided is accurate and I will comply with all tax regulations.',
      icon: 'document-text-outline',
    },
  ];

  const handleDeclarationChange = (key: keyof typeof declarations) => {
    setDeclarations({
      ...declarations,
      [key]: !declarations[key],
    });
  };

  const allDeclarationsChecked = Object.entries(declarations)
    .filter(([key]) => key !== 'allTermsAccepted')
    .every(([, value]) => value);

  const handleSubmit = () => {
    if (!allDeclarationsChecked) {
      Alert.alert('Incomplete', 'Please acknowledge all declarations to proceed');
      return;
    }

    Alert.alert(
      'Declaration Submitted',
      `Self-Declaration completed successfully!\n\nARN: ${arn}\nTimestamp: ${timestamp}\n\nYou can now proceed to Investment Plan Selection.`,
      [
        {
          text: 'Next',
          onPress: () => {
            router.push('/(drawer)/investor-agreement');
          },
        },
      ]
    );
  };

  const getCheckboxStatus = (key: string) => {
    return declarations[key as keyof typeof declarations];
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
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={28} color="#fff" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Self-Declaration Form</Text>
          <Text style={styles.headerSubtitle}>Step 5 of Investment Process</Text>
        </View>
      </LinearGradient>

      {/* Progress Indicator */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '60%' }]} />
        </View>
        <Text style={styles.progressText}>60% Complete</Text>
      </View>

      {/* Info Cards */}
      <View style={styles.infoSection}>
        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={20} color="#2196F3" />
          <Text style={styles.infoText}>ARN (Application Reference Number): {arn}</Text>
        </View>
        <View style={styles.infoCard}>
          <Ionicons name="time" size={20} color="#2196F3" />
          <Text style={styles.infoText}>Submitted on: {timestamp}</Text>
        </View>
      </View>

      {/* Declarations */}
      <View style={styles.declarationsContainer}>
        <Text style={styles.sectionTitle}>Declarations</Text>
        <Text style={styles.sectionDescription}>
          Please read and acknowledge each declaration carefully
        </Text>

        {declarationItems.map((item) => (
          <View key={item.key} style={styles.declarationItem}>
            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={() => handleDeclarationChange(item.key)}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.checkbox,
                  getCheckboxStatus(item.key) && styles.checkboxChecked,
                ]}
              >
                {getCheckboxStatus(item.key) && (
                  <Ionicons name="checkmark" size={16} color="#fff" />
                )}
              </View>
              <View style={styles.declarationContent}>
                <View style={styles.declarationHeader}>
                  <Ionicons
                    name={item.icon as any}
                    size={20}
                    color={PRIMARY_COLOR}
                  />
                  <Text style={styles.declarationTitle}>{item.title}</Text>
                </View>
                <Text style={styles.declarationDescription}>{item.description}</Text>
              </View>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Final Acknowledgment */}
      <View style={styles.acknowledgmentContainer}>
        <View style={styles.acknowledgmentCard}>
          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() =>
              setDeclarations({
                ...declarations,
                allTermsAccepted: !declarations.allTermsAccepted,
              })
            }
            activeOpacity={0.7}
          >
            <View
              style={[
                styles.checkbox,
                styles.largeCheckbox,
                declarations.allTermsAccepted && styles.checkboxChecked,
              ]}
            >
              {declarations.allTermsAccepted && (
                <Ionicons name="checkmark" size={20} color="#fff" />
              )}
            </View>
            <Text style={styles.acknowledgmentText}>
              I have read and understood all declarations above and I acknowledge them to be true and correct.
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.submitButton,
            !allDeclarationsChecked && styles.submitButtonDisabled,
          ]}
          onPress={handleSubmit}
          disabled={!allDeclarationsChecked}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={
              allDeclarationsChecked
                ? [PRIMARY_COLOR, '#1a5c0f']
                : ['#ccc', '#999']
            }
            style={styles.gradientButton}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.submitButtonText}>Continue to Agreement</Text>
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
  infoSection: {
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 24,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 12,
    gap: 12,
    alignItems: 'center',
  },
  infoText: {
    fontSize: 13,
    color: '#1976D2',
    fontWeight: '500',
    flex: 1,
  },
  declarationsContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
    marginBottom: 4,
  },
  sectionDescription: {
    fontSize: 13,
    color: '#666',
    marginBottom: 16,
  },
  declarationItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
    backgroundColor: '#fff',
  },
  checkboxChecked: {
    backgroundColor: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
  },
  largeCheckbox: {
    width: 28,
    height: 28,
    borderRadius: 8,
  },
  declarationContent: {
    flex: 1,
  },
  declarationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  declarationTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  declarationDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  acknowledgmentContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  acknowledgmentCard: {
    backgroundColor: LIGHT_COLOR,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: PRIMARY_COLOR,
  },
  acknowledgmentText: {
    fontSize: 14,
    color: PRIMARY_COLOR,
    fontWeight: '500',
    lineHeight: 20,
    flex: 1,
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
