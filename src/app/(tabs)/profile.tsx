import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "expo-router";
import { useAppModal } from "@/context/ModalContext";

const Profile = () => {
  const { user, logout } = useAuth();
  const { confirm } = useAppModal();
  const router = useRouter();

  const handleLogout = () => {
    confirm({
      title: "Log out?",
      message: "You'll need to log in again to access your tiny steps.",
      confirmText: "Log out",
      destructive: false,
      onConfirm: async () => {
        await logout();
        router.replace("/");
      },
    });
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.name?.[0]?.toUpperCase() ?? "?"}</Text>
          </View>
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>

        <Pressable
          style={styles.sectionButton}
          onPress={() => router.push('/change-password')}
        >
          <Ionicons name="lock-closed-outline" size={20} color="#1C1C1E" />
          <Text style={styles.sectionButtonText}>Change Password</Text>
          <Ionicons name="chevron-forward" size={18} color="#8E8E93" />
        </Pressable>

        <Pressable style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color="#FF3B30" />
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 60,
  },
  profileHeader: {
    alignItems: "center",
    paddingTop: 40,
    paddingBottom: 30,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#232323",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  avatarText: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "700",
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1C1C1E",
  },
  email: {
    fontSize: 14,
    color: "#8E8E93",
    marginTop: 4,
  },
  sectionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FAFAFC",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  sectionButtonText: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: "#1C1C1E",
    marginLeft: 10,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#FFD1D1",
    borderRadius: 16,
    paddingVertical: 14,
    marginTop: 8,
  },
  logoutText: {
    color: "#FF3B30",
    fontSize: 15,
    fontWeight: "600",
    marginLeft: 8,
  },
});
