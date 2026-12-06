import { useState } from "react";
import {
  ActivityIndicator,
  Modal,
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
import { authService } from "@/services/authService";
import { AVATARS, getAvatar } from "@/constants/avatars";
import type { AvatarId } from "@/constants/avatars";

const Profile = () => {
  const { user, logout, updateUser } = useAuth();
  const { confirm, showSuccess, showError } = useAppModal();
  const router = useRouter();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [savingAvatar, setSavingAvatar] = useState<AvatarId | null>(null);

  const selectedAvatar = getAvatar(user?.avatar);
  const initial = user?.name?.[0]?.toUpperCase() ?? "?";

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

  const handleSelectAvatar = async (avatarId: AvatarId) => {
    if (savingAvatar) return;

    if (user?.avatar === avatarId) {
      setPickerOpen(false);
      return;
    }

    setSavingAvatar(avatarId);
    try {
      const updated = await authService.updateAvatar(avatarId);
      updateUser({ avatar: updated?.avatar ?? avatarId });
      setPickerOpen(false);
      showSuccess("Your new avatar is set.", "Looking good!");
    } catch (error) {
      showError(error, "Couldn't update your avatar");
    } finally {
      setSavingAvatar(null);
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <Pressable
            onPress={() => setPickerOpen(true)}
            style={styles.avatarPressable}
            accessibilityRole="button"
            accessibilityLabel="Change your avatar"
          >
            <View
              style={[
                styles.avatar,
                selectedAvatar ? { backgroundColor: selectedAvatar.backgroundColor } : null,
              ]}
            >
              {selectedAvatar ? (
                <Text style={styles.avatarEmoji}>{selectedAvatar.emoji}</Text>
              ) : (
                <Text style={styles.avatarText}>{initial}</Text>
              )}
            </View>
            <View style={styles.avatarBadge}>
              <Ionicons name="pencil" size={13} color="#FFFFFF" />
            </View>
          </Pressable>
          <Text style={styles.avatarHint}>Tap to change your avatar</Text>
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

      <Modal
        visible={pickerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setPickerOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setPickerOpen(false)}
            accessible={false}
          />
          <View style={styles.pickerCard}>
            <Text style={styles.pickerTitle}>Choose your avatar</Text>
            <Text style={styles.pickerSubtitle}>
              Pick the one that feels most like you today.
            </Text>

            <View style={styles.avatarGrid}>
              {AVATARS.map((avatar) => {
                const isSelected = user?.avatar === avatar.id;
                const isSaving = savingAvatar === avatar.id;

                return (
                  <Pressable
                    key={avatar.id}
                    style={styles.avatarOption}
                    onPress={() => handleSelectAvatar(avatar.id)}
                    disabled={!!savingAvatar}
                    accessibilityRole="button"
                    accessibilityLabel={`Use the ${avatar.label} avatar`}
                  >
                    <View
                      style={[
                        styles.avatarOptionCircle,
                        { backgroundColor: avatar.backgroundColor },
                        isSelected && styles.avatarOptionSelected,
                      ]}
                    >
                      {isSaving ? (
                        <ActivityIndicator size="small" color="#1C1C1E" />
                      ) : (
                        <Text style={styles.avatarOptionEmoji}>{avatar.emoji}</Text>
                      )}
                    </View>
                    <Text
                      style={[
                        styles.avatarOptionLabel,
                        isSelected && styles.avatarOptionLabelSelected,
                      ]}
                    >
                      {avatar.label}
                    </Text>
                    {isSelected && !isSaving ? (
                      <Ionicons
                        name="checkmark-circle"
                        size={17}
                        color="#1C1C1E"
                        style={styles.avatarCheck}
                      />
                    ) : null}
                  </Pressable>
                );
              })}
            </View>

            <Pressable style={styles.pickerClose} onPress={() => setPickerOpen(false)}>
              <Text style={styles.pickerCloseText}>Maybe later</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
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
  avatarPressable: {
    position: "relative",
    marginBottom: 10,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#232323",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#fff",
    fontSize: 36,
    fontWeight: "700",
  },
  avatarEmoji: {
    fontSize: 48,
  },
  avatarBadge: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#1C1C1E",
    borderWidth: 3,
    borderColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarHint: {
    fontSize: 12,
    color: "#8E8E93",
    marginBottom: 14,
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
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(17,17,17,0.45)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  pickerCard: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingVertical: 26,
    paddingHorizontal: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  pickerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1C1C1E",
    textAlign: "center",
  },
  pickerSubtitle: {
    fontSize: 14,
    color: "#8E8E93",
    textAlign: "center",
    lineHeight: 20,
    marginTop: 8,
  },
  avatarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 18,
  },
  avatarOption: {
    width: "33.33%",
    alignItems: "center",
    paddingVertical: 10,
    position: "relative",
  },
  avatarOptionCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  avatarOptionSelected: {
    borderColor: "#1C1C1E",
  },
  avatarOptionEmoji: {
    fontSize: 32,
  },
  avatarOptionLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#8E8E93",
    marginTop: 6,
  },
  avatarOptionLabelSelected: {
    color: "#1C1C1E",
  },
  avatarCheck: {
    position: "absolute",
    top: 4,
    right: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 9,
  },
  pickerClose: {
    alignSelf: "center",
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  pickerCloseText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#8E8E93",
  },
});
