import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const PRIMARY_COLOR = '#0B3108';
const LIGHT_COLOR = '#E6F7E5';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const faqData: FAQItem[] = [
  {
    id: '1',
    category: 'Getting Started',
    question: 'How do I start investing?',
    answer:
      'To start investing:\n1. Create your account\n2. Select a subscription plan\n3. Complete self-declaration and investor agreement\n4. Choose investment products\n5. Make payment\n6. Start investing!\n\nThe entire process takes about 10-15 minutes.',
  },
  {
    id: '2',
    category: 'Getting Started',
    question: 'What are the subscription fees?',
    answer:
      'We offer flexible subscription plans:\n\n• GIRBANA: ₹9,999 for 1 week\n• AURA: ₹51,000 for 2 weeks\n\nBoth plans include access to eligible products and portfolio management tools.',
  },
  {
    id: '3',
    category: 'Subscriptions',
    question: 'Can I change my subscription plan?',
    answer:
      'Yes! You can upgrade or downgrade your subscription plan anytime. The changes will take effect from the next billing cycle. Contact support for assistance.',
  },
  {
    id: '4',
    category: 'Payments',
    question: 'What are the payment methods?',
    answer:
      'We accept:\n\n• Google Pay (Instant)\n• PhonePe (Instant)\n• NEFT Transfer (2-4 hours)\n• Cash Payment (Immediate)\n\nAll payments are secure and encrypted.',
  },
  {
    id: '5',
    category: 'Payments',
    question: 'How long does payment processing take?',
    answer:
      'Processing time depends on payment method:\n• Google Pay/PhonePe: Instant\n• NEFT: 2-4 business hours\n• Cash: Immediate upon submission\n\nYou\'ll receive confirmation via email/SMS.',
  },
  {
    id: '6',
    category: 'Security',
    question: 'Is my account secure?',
    answer:
      'Yes! We use:\n• 256-bit encryption for all transactions\n• Two-Factor Authentication (2FA)\n• Secure SSL connections\n• Regular security audits\n• PCI DSS compliance\n\nYour data is protected with industry-leading security.',
  },
  {
    id: '7',
    category: 'Investments',
    question: 'What\'s the minimum investment amount?',
    answer:
      'Minimum investment depends on your subscription:\n\n• GIRBANA: 6 units minimum\n• AURA: 10 units minimum\n\nThe unit price varies by product. Your subscription determines eligible products.',
  },
  {
    id: '8',
    category: 'Investments',
    question: 'How do I withdraw money?',
    answer:
      'To withdraw:\n1. Go to Portfolio\n2. Click "Withdraw Funds"\n3. Select amount and bank account\n4. Review and confirm\n5. Processing: 2-3 business days\n\nWithdrawal requests can be made anytime during market hours.',
  },
  {
    id: '9',
    category: 'Account',
    question: 'Do you charge hidden fees?',
    answer:
      'No! All fees are transparent:\n• Subscription fees shown upfront\n• No processing fees\n• No hidden charges\n• Clear fee breakdown in your portfolio\n\nEverything is clearly stated in the terms.',
  },
  {
    id: '10',
    category: 'Account',
    question: 'What documents do I need?',
    answer:
      'For account verification, you need:\n• Aadhaar Card or PAN Card\n• Bank Account Details\n• Address Proof (optional)\n\nKYC takes 24-48 hours for verification after submission.',
  },
  {
    id: '11',
    category: 'Support',
    question: 'How do I contact support?',
    answer:
      'Multiple ways to reach us:\n\n📧 Email: support@jayantbiswas.com\n📞 Phone: +91-1800-INVEST-1\n💬 Live Chat: 9 AM - 6 PM IST\n🕐 Business Days: Monday - Friday\n\nAverage response time: 2 hours',
  },
  {
    id: '12',
    category: 'Support',
    question: 'Can I export my investment statements?',
    answer:
      'Yes! You can:\n• Download monthly statements\n• Export tax reports\n• Generate investment summaries\n• Download receipts\n\nAll documents are in PDF format and can be emailed directly.',
  },
];

export default function FAQScreen() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...new Set(faqData.map((item) => item.category))];

  const filteredFAQ =
    selectedCategory === 'All'
      ? faqData
      : faqData.filter((item) => item.category === selectedCategory);

  const toggleExpand = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <View style={styles.container}>
      {/* Custom Header without PageHeader component */}
      <LinearGradient
        colors={[PRIMARY_COLOR, '#1a5c0f']}
        style={styles.headerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Help & FAQ</Text>
          <Text style={styles.headerSubtitle}>Find answers to common questions</Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Category Filter */}
        <View style={styles.categoryContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryScroll}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryButton,
                  selectedCategory === category && styles.categoryButtonActive,
                ]}
                onPress={() => setSelectedCategory(category)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.categoryButtonText,
                    selectedCategory === category && styles.categoryButtonTextActive,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* FAQ List */}
        <View style={styles.faqContainer}>
          {filteredFAQ.length > 0 ? (
            filteredFAQ.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.faqItem,
                  expandedId === item.id && styles.faqItemExpanded,
                ]}
                onPress={() => toggleExpand(item.id)}
                activeOpacity={0.8}
              >
                <View style={styles.faqHeader}>
                  <View style={styles.faqTitleContainer}>
                    <Ionicons
                      name={expandedId === item.id ? 'chevron-up' : 'chevron-down'}
                      size={24}
                      color={PRIMARY_COLOR}
                    />
                    <Text style={styles.faqQuestion}>{item.question}</Text>
                  </View>
                </View>

                {expandedId === item.id && (
                  <View style={styles.faqAnswerContainer}>
                    <View style={styles.answerDivider} />
                    <Text style={styles.faqAnswer}>{item.answer}</Text>
                    <View style={styles.categoryTag}>
                      <Text style={styles.categoryTagText}>{item.category}</Text>
                    </View>
                  </View>
                )}
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.noResults}>
              <Ionicons name="search-outline" size={48} color="#ccc" />
              <Text style={styles.noResultsText}>No FAQs found</Text>
            </View>
          )}
        </View>

        {/* Contact Support Card */}
        <View style={styles.contactCard}>
          <View style={styles.contactHeader}>
            <Ionicons name="help-buoy-outline" size={28} color="#fff" />
            <Text style={styles.contactTitle}>Didn't find your answer?</Text>
          </View>

          <Text style={styles.contactSubtitle}>Contact our support team</Text>

          <View style={styles.contactMethods}>
            <TouchableOpacity style={styles.contactMethod} activeOpacity={0.7}>
              <Ionicons name="mail" size={20} color="#fff" />
              <Text style={styles.contactMethodText}>Email</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.contactMethod} activeOpacity={0.7}>
              <Ionicons name="call" size={20} color="#fff" />
              <Text style={styles.contactMethodText}>Call</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.contactMethod} activeOpacity={0.7}>
              <Ionicons name="chatbox" size={20} color="#fff" />
              <Text style={styles.contactMethodText}>Chat</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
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
    paddingBottom: 24,
  },
  headerContent: {
    gap: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  // Content Styles
  content: {
    flex: 1,
  },
  categoryContainer: {
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  categoryScroll: {
    paddingHorizontal: 20,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
    marginRight: 10,
    backgroundColor: '#fff',
  },
  categoryButtonActive: {
    backgroundColor: PRIMARY_COLOR,
  },
  categoryButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  categoryButtonTextActive: {
    color: '#fff',
  },
  faqContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  faqItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: LIGHT_COLOR,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  faqItemExpanded: {
    borderLeftColor: PRIMARY_COLOR,
    backgroundColor: 'rgba(11, 49, 8, 0.02)',
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  faqTitleContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    flex: 1,
  },
  faqQuestion: {
    fontSize: 15,
    fontWeight: '600',
    color: PRIMARY_COLOR,
    flex: 1,
    lineHeight: 20,
  },
  faqAnswerContainer: {
    marginTop: 12,
  },
  answerDivider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginBottom: 12,
  },
  faqAnswer: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  categoryTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: LIGHT_COLOR,
  },
  categoryTagText: {
    fontSize: 11,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  noResults: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  noResultsText: {
    fontSize: 16,
    color: '#ccc',
    marginTop: 12,
  },
  // Contact Card Styles
  contactCard: {
    marginHorizontal: 20,
    marginBottom: 24,
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  contactSubtitle: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 16,
  },
  contactMethods: {
    flexDirection: 'row',
    gap: 10,
  },
  contactMethod: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 10,
  },
  contactMethodText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
});
