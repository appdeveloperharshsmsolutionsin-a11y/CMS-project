import { Stack } from 'expo-router';

export const unstable_settings = {
  initialRouteName: 'animation', // Animation screen first
};

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="animation" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
    </Stack>
  );
}
