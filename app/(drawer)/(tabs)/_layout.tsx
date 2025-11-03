import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { DrawerToggleButton } from '@react-navigation/drawer';
import { View, Text, StyleSheet, TouchableOpacity, Platform, Modal, ScrollView, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState } from 'react';

const PRIMARY_COLOR = '#0B3108';
const LIGHT_COLOR = '#E6F7E5';

interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  icon: string;
  color: string;
  read: boolean;
}

const sampleNotifications: Notification[] = [
  {
    id: '1',
    title: 'Payment Successful',
    message: 'Your investment of ₹51,000 has been confirmed',
    timestamp: '2 hours ago',
    icon: 'checkmark-circle',
    color: '#4CAF50',
    read: false,
  },
  {
    id: '2',
    title: 'Portfolio Update',
    message: 'Your portfolio value increased by ₹2,500',
    timestamp: '4 hours ago',
    icon: 'trending-up',
    color: '#2196F3',
    read: false,
  },
  {
    id: '3',
    title: 'New Investment Available',
    message: 'Check out the latest investment opportunity - GIRBANA Pro',
    timestamp: '1 day ago',
    icon: 'star',
    color: '#FF9800',
    read: true,
  },
  {
    id: '4',
    title: 'KYC Verification',
    message: 'Your KYC has been verified successfully',
    timestamp: '3 days ago',
    icon: 'shield-checkmark',
    color: '#4CAF50',
    read: true,
  },
  {
    id: '5',
    title: 'Transaction Alert',
    message: 'Withdrawal request of ₹10,000 initiated',
    timestamp: '5 days ago',
    icon: 'swap-horizontal',
    color: '#FF6B6B',
    read: true,
  },
];

export default function TabsLayout() {
  const [notificationsVisible, setNotificationsVisible] = useState(false);
  const [notifications, setNotifications] = useState(sampleNotifications);
  const insets = useSafeAreaInsets();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleNotificationPress = () => {
    setNotificationsVisible(true);
    // Mark all as read
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const handleClearAll = () => {
    Alert.alert('Clear All', 'Are you sure you want to clear all notifications?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear',
        onPress: () => {
          setNotifications([]);
          setNotificationsVisible(false);
        },
        style: 'destructive',
      },
    ]);
  };

  // Custom Tab Bar Component
  const CustomTabBar = ({ state, descriptors, navigation }: any) => {
    return (
      <View
        style={[
          styles.tabBarContainer,
          {
            paddingBottom: Platform.OS === 'android' ? 12 : insets.bottom + 4,
            marginBottom: Platform.OS === 'android' ? 8 : 0,
          },
        ]}
      >
        {state.routes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          const getIcon = () => {
            switch (route.name) {
              case 'home':
                return 'home';
              case 'portfolio':
                return 'briefcase';
              case 'transaction':
                return 'swap-horizontal';
              case 'profile':
                return 'person';
              default:
                return 'ellipsis-horizontal';
            }
          };

          return (
            <View key={route.key} style={styles.tabItem}>
              <TouchableOpacity
                onPress={onPress}
                style={[styles.tab, isFocused && styles.tabFocused]}
                activeOpacity={0.8}
              >
                <View
                  style={[
                    styles.iconContainer,
                    isFocused && styles.iconContainerFocused,
                  ]}
                >
                  <Ionicons
                    name={getIcon()}
                    size={22}
                    color={isFocused ? '#fff' : PRIMARY_COLOR}
                  />
                </View>
                <Text
                  style={[styles.label, isFocused && styles.labelFocused]}
                  numberOfLines={1}
                >
                  {options.title || route.name}
                </Text>
                {isFocused && <View style={styles.activeIndicator} />}
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
    );
  };

  return (
    <>
      <Tabs
        tabBar={(props) => <CustomTabBar {...props} />}
        screenOptions={{
          headerStyle: {
            backgroundColor: PRIMARY_COLOR,
            borderBottomWidth: 0,
            elevation: 4,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.15,
            shadowRadius: 4,
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 20,
            letterSpacing: 0.5,
          },
          headerLeft: () => (
            <View style={styles.headerLeft}>
              <DrawerToggleButton tintColor="#fff" />
            </View>
          ),
          headerRight: () => (
            <TouchableOpacity
              onPress={handleNotificationPress}
              style={styles.notificationButton}
            >
              <Ionicons name="notifications-outline" size={24} color="#fff" />
              {unreadCount > 0 && (
                <View style={styles.notificationBadge}>
                  <Text style={styles.notificationBadgeText}>
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          ),
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: 'Home',
          }}
        />
        <Tabs.Screen
          name="portfolio"
          options={{
            title: 'Portfolio',
          }}
        />
        <Tabs.Screen
          name="transaction"
          options={{
            title: 'Transaction',
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
          }}
        />
      </Tabs>

      {/* Notifications Modal */}
      <Modal
        visible={notificationsVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setNotificationsVisible(false)}
      >
        <View style={styles.notificationOverlay}>
          <View style={styles.notificationContainer}>
            {/* Header */}
            <View style={styles.notificationHeader}>
              <View style={styles.notificationHeaderContent}>
                <Text style={styles.notificationTitle}>Notifications</Text>
                {notifications.length > 0 && (
                  <Text style={styles.notificationCount}>
                    {notifications.length} {notifications.length === 1 ? 'item' : 'items'}
                  </Text>
                )}
              </View>
              <TouchableOpacity
                onPress={() => setNotificationsVisible(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={28} color={PRIMARY_COLOR} />
              </TouchableOpacity>
            </View>

            {/* Notifications List */}
            {notifications.length > 0 ? (
              <>
                <ScrollView
                  style={styles.notificationsList}
                  showsVerticalScrollIndicator={false}
                >
                  {notifications.map((notification) => (
                    <View key={notification.id} style={styles.notificationItem}>
                      <View style={styles.notificationItemContent}>
                        <View
                          style={[
                            styles.notificationIcon,
                            { backgroundColor: notification.color + '20' },
                          ]}
                        >
                          <Ionicons
                            name={notification.icon as any}
                            size={24}
                            color={notification.color}
                          />
                        </View>

                        <View style={styles.notificationTextContent}>
                          <Text style={styles.notificationItemTitle}>
                            {notification.title}
                          </Text>
                          <Text style={styles.notificationItemMessage}>
                            {notification.message}
                          </Text>
                          <Text style={styles.notificationTime}>
                            {notification.timestamp}
                          </Text>
                        </View>
                      </View>

                      <TouchableOpacity
                        onPress={() => handleDeleteNotification(notification.id)}
                        style={styles.deleteButton}
                      >
                        <Ionicons name="trash-outline" size={20} color="#E74C3C" />
                      </TouchableOpacity>
                    </View>
                  ))}
                </ScrollView>

                {/* Clear All Button */}
                {notifications.length > 0 && (
                  <TouchableOpacity
                    style={styles.clearAllButton}
                    onPress={handleClearAll}
                  >
                    <Text style={styles.clearAllText}>Clear All Notifications</Text>
                  </TouchableOpacity>
                )}
              </>
            ) : (
              <View style={styles.emptyState}>
                <Ionicons name="notifications-off" size={64} color="#ccc" />
                <Text style={styles.emptyStateText}>No notifications</Text>
                <Text style={styles.emptyStateSubtext}>
                  You'll see your notifications here
                </Text>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: LIGHT_COLOR,
    paddingTop: 8,
    paddingHorizontal: 8,
    minHeight: Platform.OS === 'android' ? 70 : 60,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: Platform.OS === 'android' ? 8 : 0,
  },
  tabItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 4,
    minHeight: 50,
  },
  tab: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 4,
    borderRadius: 12,
    marginHorizontal: 6,
    marginVertical: 4,
    position: 'relative',
  },
  tabFocused: {
    backgroundColor: LIGHT_COLOR,
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    marginBottom: 3,
  },
  iconContainerFocused: {
    backgroundColor: PRIMARY_COLOR,
  },
  label: {
    fontSize: 9.5,
    fontWeight: '600',
    color: '#999',
    marginTop: 2,
  },
  labelFocused: {
    color: PRIMARY_COLOR,
    fontWeight: '700',
    fontSize: 10.5,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 3,
    width: 22,
    height: 2.5,
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 1.5,
  },
  headerLeft: {
    paddingLeft: 12,
  },
  notificationButton: {
    paddingRight: 16,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadge: {
    position: 'absolute',
    top: -6,
    right: 8,
    backgroundColor: '#E74C3C',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  notificationBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  // Notification Modal Styles
  notificationOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  notificationContainer: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 60,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  notificationHeaderContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
  },
  notificationCount: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  closeButton: {
    padding: 8,
  },
  notificationsList: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f8faf7',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: PRIMARY_COLOR,
  },
  notificationItemContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  notificationIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationTextContent: {
    flex: 1,
  },
  notificationItemTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: PRIMARY_COLOR,
    marginBottom: 4,
  },
  notificationItemMessage: {
    fontSize: 13,
    color: '#666',
    marginBottom: 6,
    lineHeight: 18,
  },
  notificationTime: {
    fontSize: 11,
    color: '#999',
  },
  deleteButton: {
    padding: 8,
    marginLeft: 12,
  },
  clearAllButton: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: LIGHT_COLOR,
    marginHorizontal: 16,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  clearAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#999',
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 13,
    color: '#bbb',
    marginTop: 8,
  },
});
