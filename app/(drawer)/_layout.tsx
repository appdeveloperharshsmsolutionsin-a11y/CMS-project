import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { useRouter, usePathname } from 'expo-router';
import { useState } from 'react';

const PRIMARY_COLOR = '#0B3108';
const LIGHT_COLOR = '#E6F7E5';

function CustomDrawerContent(props: any) {
  const router = useRouter();
  const pathname = usePathname();
  const [mainMenuExpanded, setMainMenuExpanded] = useState(true);
  const [investmentProcessExpanded, setInvestmentProcessExpanded] = useState(false);

  const mainMenuItems = [
    {
      name: 'Home',
      route: '/(drawer)/(tabs)/home',
      icon: 'home-outline',
    },
    {
      name: 'Portfolio',
      route: '/(drawer)/(tabs)/portfolio',
      icon: 'briefcase-outline',
    },
    {
      name: 'Transaction',
      route: '/(drawer)/(tabs)/transaction',
      icon: 'swap-horizontal-outline',
    },
    {
      name: 'Profile',
      route: '/(drawer)/(tabs)/profile',
      icon: 'person-outline',
    },
  ];

  const investmentProcessPages = [
    {
      name: 'Self-Declaration',
      route: '/(drawer)/self-declaration',
      icon: 'document-text-outline',
    },
    {
      name: 'Investor Agreement',
      route: '/(drawer)/investor-agreement',
      icon: 'shield-checkmark-outline',
    },
    {
      name: 'Investment Selection',
      route: '/(drawer)/marketplace',
      icon: 'storefront-outline',
    },
    {
      name: 'Payment Process',
      route: '/(drawer)/payment-process',
      icon: 'card-outline',
    },
  ];

  const isActiveRoute = (route: string) => {
    return pathname.includes(route.split('/').pop() || '');
  };

  return (
    <DrawerContentScrollView
      {...props}
      style={styles.drawerContent}
      contentContainerStyle={styles.drawerContentContainer}
      scrollEnabled={true}
    >
      {/* Drawer Header - Full Width */}
      <View style={styles.drawerHeaderWrapper}>
        <View style={styles.drawerHeader}>
          <View style={styles.appLogoContainer}>
            <Ionicons name="trending-up" size={40} color="#fff" />
          </View>
          <Text style={styles.appName}>Jayant Biswas</Text>
          <Text style={styles.appSubtitle}>Investments</Text>
          <Text style={styles.userEmail}>user@jayantbiswas.com</Text>
        </View>
      </View>

      {/* User Profile Section */}
      <View style={styles.userProfileSection}>
        <View style={styles.userAvatar}>
          <Text style={styles.avatarText}>JB</Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>User Name</Text>
          <Text style={styles.userMembership}>Premium Member</Text>
        </View>
      </View>

      {/* Main Menu Section with Expand/Collapse */}
      <View style={styles.menuSection}>
        <TouchableOpacity
          style={styles.mainMenuItem}
          onPress={() => setMainMenuExpanded(!mainMenuExpanded)}
          activeOpacity={0.7}
        >
          <View style={styles.menuItemLeft}>
            <Ionicons name="apps-outline" size={22} color={PRIMARY_COLOR} />
            <Text style={styles.mainMenuText}>Main Menu</Text>
          </View>
          <Ionicons
            name={mainMenuExpanded ? 'chevron-up' : 'chevron-down'}
            size={20}
            color="#666"
          />
        </TouchableOpacity>

        {/* Expandable Main Menu Items */}
        {mainMenuExpanded && (
          <View style={styles.subMenuContainer}>
            {mainMenuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.subMenuItem,
                  isActiveRoute(item.route) && styles.subMenuItemActive,
                ]}
                onPress={() => {
                  router.push(item.route as any);
                }}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={item.icon as any}
                  size={20}
                  color={isActiveRoute(item.route) ? PRIMARY_COLOR : '#666'}
                />
                <Text
                  style={[
                    styles.subMenuText,
                    isActiveRoute(item.route) && styles.subMenuTextActive,
                  ]}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* Investment Process Section */}
      <View style={styles.menuSection}>
        <TouchableOpacity
          style={styles.mainMenuItem}
          onPress={() => setInvestmentProcessExpanded(!investmentProcessExpanded)}
          activeOpacity={0.7}
        >
          <View style={styles.menuItemLeft}>
            <Ionicons name="trending-up" size={22} color={PRIMARY_COLOR} />
            <Text style={styles.mainMenuText}>Investment Process</Text>
          </View>
          <Ionicons
            name={investmentProcessExpanded ? 'chevron-up' : 'chevron-down'}
            size={20}
            color="#666"
          />
        </TouchableOpacity>

        {/* Expandable Investment Process Items */}
        {investmentProcessExpanded && (
          <View style={styles.subMenuContainer}>
            {investmentProcessPages.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.subMenuItem,
                  isActiveRoute(item.route) && styles.subMenuItemActive,
                ]}
                onPress={() => {
                  router.push(item.route as any);
                }}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={item.icon as any}
                  size={20}
                  color={isActiveRoute(item.route) ? PRIMARY_COLOR : '#666'}
                />
                <Text
                  style={[
                    styles.subMenuText,
                    isActiveRoute(item.route) && styles.subMenuTextActive,
                  ]}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Help & Support Section */}
      <View style={styles.menuSection}>
        <Text style={styles.sectionTitle}>Support</Text>
        <TouchableOpacity
          style={[
            styles.drawerItem,
            isActiveRoute('faq') && styles.drawerItemActive,
          ]}
          onPress={() => {
            router.push('/(drawer)/faq');
          }}
          activeOpacity={0.7}
        >
          <Ionicons
            name="help-circle-outline"
            size={22}
            color={isActiveRoute('faq') ? PRIMARY_COLOR : '#666'}
          />
          <Text
            style={[
              styles.drawerItemText,
              isActiveRoute('faq') && styles.drawerItemTextActive,
            ]}
          >
            Help & FAQ
          </Text>
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <View style={styles.drawerFooter}>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => router.replace('/(auth)/login')}
          activeOpacity={0.7}
        >
          <Ionicons name="log-out-outline" size={20} color="#E74C3C" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  );
}

export default function DrawerLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          drawerStyle: {
            backgroundColor: '#fff',
            width: 280,
          },
          headerStyle: {
            backgroundColor: PRIMARY_COLOR,
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          drawerHideStatusBarOnOpen: true,
        }}
      >
        {/* Main Tab Navigation */}
        <Drawer.Screen
          name="(tabs)"
          options={{
            headerShown: false,
            title: 'Home',
          }}
        />

        {/* Investment Process Pages */}
        <Drawer.Screen
          name="self-declaration"
          options={{
            title: 'Self-Declaration',
            headerShown: true,
          }}
        />
        <Drawer.Screen
          name="investor-agreement"
          options={{
            title: 'Investor Agreement',
            headerShown: true,
          }}
        />
        <Drawer.Screen
          name="marketplace"
          options={{
            title: 'Investment Selection',
            headerShown: true,
          }}
        />

        {/* Payment Process Page */}
        <Drawer.Screen
          name="payment-process"
          options={{
            title: 'Payment Process',
            headerShown: true,
          }}
        />

        {/* FAQ Page */}
        <Drawer.Screen
          name="faq"
          options={{
            title: 'Help & FAQ',
            headerShown: true,
          }}
        />

        {/* Modal (if used for special screens) */}
        <Drawer.Screen
          name="modal"
          options={{
            title: 'Modal',
            headerShown: true,
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  drawerContent: {
    flex: 1,
    backgroundColor: '#fff',
  },
  drawerContentContainer: {
    paddingTop: 0,
    paddingHorizontal: 0, // Remove horizontal padding
  },
  // Full width header wrapper
  drawerHeaderWrapper: {
    marginHorizontal: -16, // Negative margin to extend full width
    marginTop: -16,
    marginBottom: 0,
    backgroundColor: PRIMARY_COLOR,
    paddingHorizontal: 16, // Add back padding inside
  },
  drawerHeader: {
    paddingTop: 40, // Extra padding for status bar area
    paddingHorizontal: 4,
    paddingBottom: 24,
    backgroundColor: 'transparent',
    alignItems: 'center',
  },
  appLogoContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: LIGHT_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  appName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 2,
  },
  appSubtitle: {
    fontSize: 14,
    color: LIGHT_COLOR,
    fontWeight: '600',
    marginBottom: 8,
  },
  userEmail: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  userProfileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: LIGHT_COLOR,
    marginHorizontal: 16,
    borderRadius: 12,
    marginBottom: 16,
    marginTop: 16,
  },
  userAvatar: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: PRIMARY_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: PRIMARY_COLOR,
    marginBottom: 3,
  },
  userMembership: {
    fontSize: 12,
    color: PRIMARY_COLOR,
    opacity: 0.8,
  },
  menuSection: {
    paddingHorizontal: 16,
    marginBottom: 6,
  },
  mainMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: LIGHT_COLOR,
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: PRIMARY_COLOR,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  mainMenuText: {
    fontSize: 16,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  subMenuContainer: {
    marginLeft: 12,
    borderLeftWidth: 3,
    borderLeftColor: LIGHT_COLOR,
    paddingLeft: 8,
  },
  subMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 4,
    gap: 12,
  },
  subMenuItemActive: {
    backgroundColor: LIGHT_COLOR,
  },
  subMenuText: {
    fontSize: 15,
    color: '#666',
    fontWeight: '500',
  },
  subMenuTextActive: {
    color: PRIMARY_COLOR,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 16,
    marginHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#999',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
    marginLeft: 12,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 4,
    gap: 12,
  },
  drawerItemActive: {
    backgroundColor: LIGHT_COLOR,
  },
  drawerItemText: {
    fontSize: 15,
    color: '#666',
    fontWeight: '500',
  },
  drawerItemTextActive: {
    color: PRIMARY_COLOR,
    fontWeight: '600',
  },
  drawerFooter: {
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    padding: 20,
    marginTop: 'auto',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
  },
  logoutText: {
    fontSize: 16,
    color: '#E74C3C',
    fontWeight: '500',
  },
});
