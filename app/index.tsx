import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withSequence,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const PRIMARY_COLOR = '#0B3108';
const LIGHT_COLOR = '#E6F7E5';

export default function SplashScreen() {
  const router = useRouter();

  // Animation values
  const logoOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0.3);
  const textOpacity = useSharedValue(0);
  const textTranslateY = useSharedValue(30);
  const bottomOpacity = useSharedValue(0);
  const bottomTranslateY = useSharedValue(20);

  // Animated styles
  const logoAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: logoOpacity.value,
      transform: [{ scale: logoScale.value }],
    };
  });

  const textAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: textOpacity.value,
      transform: [{ translateY: textTranslateY.value }],
    };
  });

  const bottomAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: bottomOpacity.value,
      transform: [{ translateY: bottomTranslateY.value }],
    };
  });

  useEffect(() => {
    // Logo animation - starts immediately
    logoOpacity.value = withTiming(1, {
      duration: 600,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });

    logoScale.value = withSpring(1, {
      damping: 12,
      stiffness: 80,
      mass: 1,
    });

    // Text animation - starts after logo
    textOpacity.value = withDelay(
      400,
      withTiming(1, {
        duration: 600,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      })
    );

    textTranslateY.value = withDelay(
      400,
      withTiming(0, {
        duration: 600,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      })
    );

    // Bottom info animation - starts after text
    bottomOpacity.value = withDelay(
      900,
      withTiming(1, {
        duration: 600,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      })
    );

    bottomTranslateY.value = withDelay(
      900,
      withTiming(0, {
        duration: 600,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      })
    );

    // Navigate after 3 seconds
    const timer = setTimeout(() => {
      router.replace('/(auth)/login');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={[PRIMARY_COLOR, '#1a5c0f']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {/* Animated Background Elements */}
      <View style={styles.backgroundShapes}>
        <View style={[styles.shape, styles.shape1]} />
        <View style={[styles.shape, styles.shape2]} />
        <View style={[styles.shape, styles.shape3]} />
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Logo Container */}
        <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
          <View style={styles.logoBg}>
            <Ionicons name="trending-up" size={60} color={PRIMARY_COLOR} />
          </View>
        </Animated.View>

        {/* App Name and Tagline */}
        <Animated.View style={[styles.textContainer, textAnimatedStyle]}>
          <Text style={styles.appName}>Jayant Biswas</Text>
          <Text style={styles.appName2}>Investments</Text>
          <View style={styles.divider} />
          <Text style={styles.tagline}>Smart Investment Solutions</Text>
        </Animated.View>
      </View>

      {/* Bottom Info */}
      <Animated.View style={[styles.bottomContainer, bottomAnimatedStyle]}>
        <View style={styles.dot} />
        <Text style={styles.version}>Loading...</Text>
        <View style={styles.dot} />
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: PRIMARY_COLOR,
  },
  backgroundShapes: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  shape: {
    position: 'absolute',
    opacity: 0.1,
  },
  shape1: {
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#fff',
    top: -100,
    right: -100,
  },
  shape2: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: LIGHT_COLOR,
    bottom: -50,
    left: -50,
  },
  shape3: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#fff',
    top: '50%',
    left: -75,
  },
  content: {
    alignItems: 'center',
    zIndex: 10,
  },
  logoContainer: {
    marginBottom: 40,
  },
  logoBg: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: LIGHT_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 15,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  textContainer: {
    alignItems: 'center',
  },
  appName: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 0.5,
  },
  appName2: {
    fontSize: 32,
    fontWeight: '600',
    color: LIGHT_COLOR,
    marginTop: 4,
    letterSpacing: 1,
  },
  divider: {
    width: 60,
    height: 2,
    backgroundColor: LIGHT_COLOR,
    marginVertical: 16,
    borderRadius: 1,
  },
  tagline: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.85)',
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 60,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: LIGHT_COLOR,
  },
  version: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
    letterSpacing: 0.5,
  },
});
