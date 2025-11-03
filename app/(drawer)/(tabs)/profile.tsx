import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const PRIMARY_COLOR = '#0B3108';
const LIGHT_COLOR = '#E6F7E5';

export default function ProfileScreen() {
  const router = useRouter();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [editProfileModalVisible, setEditProfileModalVisible] = useState(false);
  const [editedName, setEditedName] = useState('John Doe');
  const [editedPhone, setEditedPhone] = useState('+91 98765 43210');

  const [userProfile, setUserProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+91 98765 43210',
    kyc: 'Verified',
    joinDate: 'Jan 15, 2024',
    accountStatus: 'Active',
  });

  const handleEditProfile = () => {
    setEditedName(userProfile.name);
    setEditedPhone(userProfile.phone);
    setEditProfileModalVisible(true);
  };

  const handleSaveProfile = () => {
    if (!editedName.trim() || !editedPhone.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setUserProfile({
      ...userProfile,
      name: editedName,
      phone: editedPhone,
    });

    setEditProfileModalVisible(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const handleKYCStatus = () => {
    Alert.alert(
      'KYC Status Details',
      `Status: ${userProfile.kyc}\n\nVerification Date: Jan 10, 2024\nDocument Type: Aadhaar\nVerified By: Admin Team\n\nYour KYC verification is complete and verified. Your profile is in good standing.`,
      [{ text: 'OK' }]
    );
  };

  const handleSecuritySettings = () => {
    Alert.alert(
      'Security Settings',
      'Two-Factor Authentication (2FA) is currently ENABLED\n\nYour security settings:\n✓ Password Protected\n✓ 2FA Enabled\n✓ Login Notifications: ON\n\nTap below to change security settings',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Disable 2FA',
          onPress: () =>
            Alert.alert('Confirm', 'Are you sure you want to disable 2FA?', [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Disable',
                onPress: () => Alert.alert('Success', '2FA has been disabled'),
                style: 'destructive',
              },
            ]),
          style: 'destructive',
        },
      ]
    );
  };

  const handleDownloadDocuments = () => {
    Alert.alert(
      'Download Documents',
      'Available documents for download:\n\n1. Investment Agreement PDF\n2. KYC Verification Letter\n3. Account Statement (Last 6 months)\n4. Tax Documents',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Download All',
          onPress: () => {
            Alert.alert(
              'Downloading',
              'Your documents are being prepared...\n\nDownload will complete in a few moments.'
            );
          },
        },
      ]
    );
  };

  const handleNotificationSettings = () => {
    const newStatus = !notificationsEnabled;
    setNotificationsEnabled(newStatus);
    Alert.alert(
      'Notifications Updated',
      `Push notifications are now ${newStatus ? 'ENABLED' : 'DISABLED'}`
    );
  };

  const handleEmailUpdatesSettings = () => {
    const newStatus = !emailUpdates;
    setEmailUpdates(newStatus);
    Alert.alert(
      'Email Settings Updated',
      `Email updates are now ${newStatus ? 'ENABLED' : 'DISABLED'}`
    );
  };

  const handleHelpCenter = () => {
    Alert.alert(
      'Help Center',
      'Popular Topics:\n\n• How to invest?\n• Portfolio management\n• Withdrawal process\n• Transaction help\n• Account security',
      [
        { text: 'Close', style: 'cancel' },
        {
          text: 'Browse FAQs',
          onPress: () =>
            Alert.alert(
              'FAQs',
              '1. How do I start investing?\n2. What are the fees?\n3. How do I withdraw?\n4. Is my data secure?\n5. How do I contact support?'
            ),
        },
      ]
    );
  };

  const handleContactSupport = () => {
    Alert.alert(
      'Contact Support',
      'Get in touch with us:\n\n📧 Email: support@jayantbiswas.com\n📞 Phone: +91-1800-INVEST-1\n💬 Live Chat: Available 9 AM - 6 PM IST\n\nWould you like to send an email?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send Email',
          onPress: () =>
            Alert.alert(
              'Email Draft',
              'Opening default email client...\n\nTo: support@jayantbiswas.com\n\nCompose your message and send.'
            ),
        },
      ]
    );
  };

  const handlePrivacyPolicy = () => {
    Alert.alert(
      'Privacy Policy & Terms',
      'Important Information:\n\n📋 Privacy Policy\n⚖️ Terms of Service\n📝 Disclaimer\n🔐 Data Protection\n📱 Cookie Policy',
      [
        { text: 'Close', style: 'cancel' },
        {
          text: 'Read Full Policy',
          onPress: () =>
            Alert.alert(
              'Privacy Policy',
              'Privacy Policy (Summary):\n\nWe collect personal information to provide investment services. Your data is encrypted and protected. We do not share your information with third parties without consent. You have the right to access, modify, or delete your data at any time.\n\nFor complete policy, visit our website.'
            ),
        },
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        onPress: () => {
          Alert.alert('Logged Out', 'You have been logged out successfully');
          router.replace('/(auth)/login');
        },
        style: 'destructive',
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      <LinearGradient
        colors={[PRIMARY_COLOR, '#1a5c0f']}
        style={styles.headerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.profileContainer}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {userProfile.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </Text>
          </View>
          <Text style={styles.profileName}>{userProfile.name}</Text>
          <Text style={styles.profileEmail}>{userProfile.email}</Text>
        </View>
      </LinearGradient>

      {/* Profile Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Account Status</Text>
          <Text style={[styles.statValue, { color: '#4CAF50' }]}>
            {userProfile.accountStatus}
          </Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Member Since</Text>
          <Text style={styles.statValue}>{userProfile.joinDate}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>KYC Status</Text>
          <Text style={[styles.statValue, { color: '#4CAF50' }]}>
            {userProfile.kyc}
          </Text>
        </View>
      </View>

      {/* Profile Info */}
      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>Personal Information</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Phone</Text>
            <Text style={styles.infoValue}>{userProfile.phone}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>{userProfile.email}</Text>
          </View>
        </View>
      </View>

      {/* Menu Items */}
      <View style={styles.menuSection}>
        <Text style={styles.sectionTitle}>Account Settings</Text>

        {/* Edit Profile */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={handleEditProfile}
          activeOpacity={0.7}
        >
          <Ionicons name="person-circle-outline" size={22} color={PRIMARY_COLOR} />
          <Text style={styles.menuItemText}>Edit Profile</Text>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </TouchableOpacity>

        {/* KYC Status */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={handleKYCStatus}
          activeOpacity={0.7}
        >
          <Ionicons name="document-text-outline" size={22} color={PRIMARY_COLOR} />
          <Text style={styles.menuItemText}>KYC Status</Text>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </TouchableOpacity>

        {/* Security Settings */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={handleSecuritySettings}
          activeOpacity={0.7}
        >
          <Ionicons name="lock-closed-outline" size={22} color={PRIMARY_COLOR} />
          <Text style={styles.menuItemText}>Security Settings</Text>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </TouchableOpacity>

        {/* Download Documents */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={handleDownloadDocuments}
          activeOpacity={0.7}
        >
          <Ionicons name="download-outline" size={22} color={PRIMARY_COLOR} />
          <Text style={styles.menuItemText}>Download Documents</Text>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </TouchableOpacity>
      </View>

      {/* Notifications */}
      <View style={styles.menuSection}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <TouchableOpacity
          style={styles.notificationItem}
          onPress={handleNotificationSettings}
          activeOpacity={0.7}
        >
          <View>
            <Text style={styles.notificationTitle}>Push Notifications</Text>
            <Text style={styles.notificationDesc}>
              Receive investment alerts and updates
            </Text>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={handleNotificationSettings}
            trackColor={{ false: '#e0e0e0', true: LIGHT_COLOR }}
            thumbColor={notificationsEnabled ? PRIMARY_COLOR : '#f4f3f4'}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.notificationItem}
          onPress={handleEmailUpdatesSettings}
          activeOpacity={0.7}
        >
          <View>
            <Text style={styles.notificationTitle}>Email Updates</Text>
            <Text style={styles.notificationDesc}>
              Receive email newsletters and news
            </Text>
          </View>
          <Switch
            value={emailUpdates}
            onValueChange={handleEmailUpdatesSettings}
            trackColor={{ false: '#e0e0e0', true: LIGHT_COLOR }}
            thumbColor={emailUpdates ? PRIMARY_COLOR : '#f4f3f4'}
          />
        </TouchableOpacity>
      </View>

      {/* Support & Legal */}
      <View style={styles.menuSection}>
        <Text style={styles.sectionTitle}>Support</Text>

        {/* Help Center */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={handleHelpCenter}
          activeOpacity={0.7}
        >
          <Ionicons name="help-circle-outline" size={22} color={PRIMARY_COLOR} />
          <Text style={styles.menuItemText}>Help Center</Text>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </TouchableOpacity>

        {/* Contact Support */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={handleContactSupport}
          activeOpacity={0.7}
        >
          <Ionicons name="mail-outline" size={22} color={PRIMARY_COLOR} />
          <Text style={styles.menuItemText}>Contact Support</Text>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </TouchableOpacity>

        {/* Privacy & Terms */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={handlePrivacyPolicy}
          activeOpacity={0.7}
        >
          <Ionicons name="shield-checkmark-outline" size={22} color={PRIMARY_COLOR} />
          <Text style={styles.menuItemText}>Privacy & Terms</Text>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
        activeOpacity={0.8}
      >
        <Ionicons name="log-out-outline" size={20} color="#FF3B30" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <View style={{ height: 30 }} />

      {/* Edit Profile Modal */}
      <Modal
        visible={editProfileModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setEditProfileModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setEditProfileModalVisible(false)}>
                <Ionicons name="close" size={28} color={PRIMARY_COLOR} />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Edit Profile</Text>
              <TouchableOpacity onPress={handleSaveProfile}>
                <Text style={styles.modalSaveButton}>Save</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Full Name</Text>
                <TouchableOpacity
                  style={styles.input}
                  onPress={() => {
                    Alert.prompt(
                      'Edit Name',
                      'Enter your full name',
                      (text) => {
                        if (text) setEditedName(text);
                      },
                      'plain-text',
                      editedName
                    );
                  }}
                >
                  <Text style={styles.inputText}>{editedName}</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Phone Number</Text>
                <TouchableOpacity
                  style={styles.input}
                  onPress={() => {
                    Alert.prompt(
                      'Edit Phone',
                      'Enter your phone number',
                      (text) => {
                        if (text) setEditedPhone(text);
                      },
                      'plain-text',
                      editedPhone
                    );
                  }}
                >
                  <Text style={styles.inputText}>{editedPhone}</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email (Cannot Change)</Text>
                <View style={[styles.input, styles.inputDisabled]}>
                  <Text style={styles.inputText}>{userProfile.email}</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSaveProfile}
              >
                <LinearGradient
                  colors={[PRIMARY_COLOR, '#1a5c0f']}
                  style={styles.saveButtonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <Text style={styles.saveButtonText}>Save Changes</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    paddingVertical: 30,
    alignItems: 'center',
  },
  profileContainer: {
    alignItems: 'center',
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: LIGHT_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  statLabel: {
    fontSize: 11,
    color: '#999',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
  },
  infoSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
  },
  menuSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  menuItemText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: PRIMARY_COLOR,
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  notificationTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: PRIMARY_COLOR,
    marginBottom: 4,
  },
  notificationDesc: {
    fontSize: 12,
    color: '#999',
  },
  logoutButton: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 24,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#FF3B30',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF3B30',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
  },
  modalSaveButton: {
    fontSize: 16,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
  },
  modalBody: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: PRIMARY_COLOR,
    marginBottom: 8,
  },
  input: {
    backgroundColor: LIGHT_COLOR,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
  },
  inputDisabled: {
    opacity: 0.6,
  },
  inputText: {
    fontSize: 14,
    color: PRIMARY_COLOR,
    fontWeight: '500',
  },
  saveButton: {
    marginTop: 20,
    borderRadius: 12,
    overflow: 'hidden',
  },
  saveButtonGradient: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});
