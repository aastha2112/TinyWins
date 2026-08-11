import { Stack, useRouter } from "expo-router";
import AuthProvider, { useAuth } from "../context/AuthContext";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import HabitProvider from "@/context/HabitsContext";
import ModalProvider from "@/context/ModalContext";

function InnerLayout() {
  const {isAuthenticated, isLoading} = useAuth()
  const router = useRouter()

useEffect(()=>{
  if( !isLoading && isAuthenticated){
    router.replace('/(tabs)/home')
  }
},[isAuthenticated, isLoading])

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