import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { authService } from "@/services/authService";
import { getPasswordHint, isPasswordValid } from "@/utils/validation";

const ChangePassword = () => {
  const router = useRouter();

  const [currentPswd, setCurrentPswd] = useState("");
  const [newPswd, setNewPswd] = useState("");
  const [confirmPswd, setConfirmPswd] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const hint = getPasswordHint(newPswd);

  const handleChangePassword = async () => {
    setMessage(null);

    if (!currentPswd || !newPswd || !confirmPswd) {
      setMessage({ type: "error", text: "Please fill in all fields." });
      return;
    }

    if (!isPasswordValid(newPswd)) {
      setMessage({ type: "error", text: "New password doesn't meet the requirements." });
      return;
    }

    if (newPswd !== confirmPswd) {
      setMessage({ type: "error", text: "New passwords don't match." });
      return;
    }

    setSubmitting(true);
    try {
      await authService.changePassword({
        currentPassword: currentPswd,
        newPassword: newPswd,
      });
      setMessage({ type: "success", text: "Password updated successfully!" });
      setCurrentPswd("");
      setNewPswd("");
      setConfirmPswd("");
    } catch (err: any) {
      setMessage({ type: "error", text: err.message || "Something went wrong." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} hitSlop={8}>
            <Ionicons name="close" size={26} color="#1C1C1E" />
          </Pressable>
          <Text style={styles.headerTitle}>Change Password</Text>
          <View style={{ width: 26 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.formCard}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Current Password</Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.input}
                  placeholder="Enter current password"
                  placeholderTextColor="#C7C7CC"
                  secureTextEntry={!showCurrent}
                  value={currentPswd}
                  onChangeText={setCurrentPswd}
                />
                <Pressable onPress={() => setShowCurrent((p) => !p)} hitSlop={8}>
                  <Ionicons name={showCurrent ? "eye-off-outline" : "eye-outline"} size={20} color="#8E8E93" />
                </Pressable>
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>New Password</Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.input}
                  placeholder="Enter new password"
                  placeholderTextColor="#C7C7CC"
                  secureTextEntry={!showNew}
                  value={newPswd}
                  onChangeText={setNewPswd}
                />
                <Pressable onPress={() => setShowNew((p) => !p)} hitSlop={8}>
                  <Ionicons name={showNew ? "eye-off-outline" : "eye-outline"} size={20} color="#8E8E93" />
                </Pressable>
              </View>
              {hint.text && (
                <Text style={[styles.hint, hint.passed && styles.hintPassed]}>
                  {hint.passed ? "✓ " : ""}{hint.text}
                </Text>
              )}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Confirm New Password</Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.input}
                  placeholder="Re-enter new password"
                  placeholderTextColor="#C7C7CC"
                  secureTextEntry={!showConfirm}
                  value={confirmPswd}
                  onChangeText={setConfirmPswd}
                />
                <Pressable onPress={() => setShowConfirm((p) => !p)} hitSlop={8}>
                  <Ionicons name={showConfirm ? "eye-off-outline" : "eye-outline"} size={20} color="#8E8E93" />
                </Pressable>
              </View>
            </View>

            {message && (
              <View style={[styles.messageBanner, message.type === "success" ? styles.successBanner : styles.errorBanner]}>
                <Ionicons
                  name={message.type === "success" ? "checkmark-circle" : "alert-circle"}
                  size={18}
                  color={message.type === "success" ? "#34C759" : "#FF3B30"}
                />
                <Text style={[styles.messageText, message.type === "success" ? styles.successText : styles.errorText]}>
                  {message.text}
                </Text>
              </View>
            )}

            <Pressable
              style={[styles.updateButton, submitting && styles.updateButtonDisabled]}
              onPress={handleChangePassword}
              disabled={submitting}
            >
              {submitting ? (
                <ActivityIndicator size="small" color="#FFF" />
              ) : (
                <Text style={styles.updateButtonText}>Update Password</Text>
              )}
            </Pressable>

            {message?.type === "success" && (
              <Pressable style={styles.doneButton} onPress={() => router.back()}>
                <Text style={styles.doneButtonText}>Done</Text>
              </Pressable>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ChangePassword;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1C1C1E",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 60,
    flexGrow: 1,
  },
  formCard: {
    backgroundColor: "#FAFAFC",
    borderRadius: 16,
    padding: 16,
    marginTop: 8,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1C1C1E",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.3,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#F0F0F3",
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#1C1C1E",
    paddingVertical: 14,
  },
  hint: {
    fontSize: 12,
    color: "#8E8E93",
    marginTop: 6,
  },
  hintPassed: {
    color: "#34C759",
  },
  messageBanner: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  successBanner: {
    backgroundColor: "#E8F8E8",
  },
  errorBanner: {
    backgroundColor: "#FDEAEA",
  },
  messageText: {
    fontSize: 13,
    fontWeight: "600",
    marginLeft: 8,
    flex: 1,
  },
  successText: {
    color: "#2E7D32",
  },
  errorText: {
    color: "#C62828",
  },
  updateButton: {
    backgroundColor: "#000000",
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: "center",
  },
  updateButtonDisabled: {
    opacity: 0.6,
  },
  updateButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  doneButton: {
    marginTop: 10,
    alignItems: "center",
    paddingVertical: 10,
  },
  doneButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#007AFF",
  },
});
