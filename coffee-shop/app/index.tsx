import { Text, View } from "react-native";
import { useEffect } from "react";
import { router } from "expo-router";

export default function Index() {
  useEffect(() => {
    const timer = setTimeout(() => {
      // Navigate to onboarding screen after 2 seconds
      router.replace("/onboardingScreen");
    }, 2000);

    // Clean up the timer if component unmounts
    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to my Coffee Shop App!
      </Text>
    </View>
  );
}