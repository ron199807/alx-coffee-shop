import "../global.css";
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="OnboardingScreen" />
      <Stack.Screen name="HomeScreen" />
      <Stack.Screen name="ItemDetailsScreen" />
      <Stack.Screen name="OrderScreen" />
      <Stack.Screen name="DeliveryScreen" />
    </Stack>
  );
}