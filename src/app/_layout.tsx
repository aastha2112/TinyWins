import { Stack, useRouter } from "expo-router";
import AuthProvider, { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import HabitProvider from "@/context/HabitsContext";
import ModalProvider from "@/context/ModalContext";
import { onboardingStorage } from "@/utils/onboardingStorage";

function InnerLayout() {
  const {isAuthenticated, isLoading, user} = useAuth()
  const router = useRouter()
  const [onboardingChecked, setOnboardingChecked] = useState(false)
  const [onboardingComplete, setOnboardingComplete] = useState(true)

  useEffect(() => {
    let active = true
    if (!isLoading && isAuthenticated && user?.id) {
      onboardingStorage.isComplete(user.id).then((complete) => {
        if (active) {
          setOnboardingComplete(complete)
          setOnboardingChecked(true)
        }
      })
    }
    return () => { active = false }
  }, [isAuthenticated, isLoading, user?.id])

  useEffect(() => {
    if (!isLoading && isAuthenticated && onboardingChecked) {
      if (onboardingComplete) {
        router.replace('/(tabs)/home')
      } else {
        router.replace('/onboarding/questions')
      }
    }
  }, [isAuthenticated, isLoading, onboardingChecked, onboardingComplete])

if(isLoading){
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size={"large"}/>
    </View>
  )
}

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="onboarding/SecondScreen" />
      <Stack.Screen name="onboarding/FinalScreen" />
      <Stack.Screen name="onboarding/questions" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" options={{ contentStyle: { backgroundColor: 'transparent' } }} />
      <Stack.Screen name="create-habit" options={{ presentation: 'modal', headerShown: false }} />
      <Stack.Screen name="edit-habit/[id]" options={{ presentation: 'modal', headerShown: false }} />
      <Stack.Screen name="change-password" options={{ presentation: 'modal', headerShown: false }} />
    </Stack>
  );
}


export default function RootLayout(){
  return (
    <ModalProvider>
      <AuthProvider>
        <HabitProvider>
        <InnerLayout/>
        </HabitProvider>
      </AuthProvider>
    </ModalProvider>
  )
}