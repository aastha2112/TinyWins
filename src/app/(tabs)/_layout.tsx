import CustomTabBar from "@/components/main/CustomTabBar";
import { Tabs } from "expo-router";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Entypo from '@expo/vector-icons/Entypo';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const MainLayout = () => {
  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe}>
        <Tabs screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: 'transparent' } }} 
        tabBar={(props)=> <CustomTabBar {...props}/>}>
          <Tabs.Screen name="home" options={{ tabBarLabel: 'home', tabBarIcon: ({ color, size }) => (
                  <Ionicons name="home" size={size} color={color} />
                )}} />
            <Tabs.Screen name="wins" options={{ tabBarLabel: 'wins' , tabBarIcon: ({ color, size }) => (
                  <Entypo name="baidu" size={size} color={color}  />
                )}}  />
              <Tabs.Screen name="analytics" options={{ tabBarLabel: 'analytics' , tabBarIcon: ({ color, size }) => (
                    <MaterialCommunityIcons name="google-analytics" size={size} color={color} />
                  )}} />
            <Tabs.Screen name="profile" options={{ tabBarLabel: 'profile', tabBarIcon: ({ color, size }) => (
                  <FontAwesome5 name="user-circle" size={size} color={color} />
                )}} />
        </Tabs>
      </SafeAreaView>
    </View>
  );
};

export default MainLayout;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  safe: {
    flex: 1,
  },
});
