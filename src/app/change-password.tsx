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

  const formatHint = getPasswordHint(newPswd);
  const isSameAsCurrent = currentPswd.length > 0 && newPswd.length > 0 && currentPswd === newPswd;
  const hint = formatHint.passed && isSameAsCurrent
    ? { text: "Must be different from your current password", passed: false }
    : formatHint;

  const handleChangePassword = async () => {
    setMessage(null);

    if (!currentPswd || !newPswd || !confirmPswd) {
      setMessage({ type: "error", text: "Please fill in all fields." });
      return;
    }

    if (currentPswd === newPswd) {
      setMessage({ type: "error", text: "New password must be different from your current password." });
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
          <Text style={styles.headerTitle}>Change password</Text>
          <View style={{ width: 26 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.field}>
            <Text style={styles.label}>Current password</Text>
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

          <View style={styles.field}>
            <Text style={styles.label}>New password</Text>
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

          <View style={styles.field}>
            <Text style={styles.label}>Confirm new password</Text>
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
            {confirmPswd.length > 0 && newPswd !== confirmPswd && (
              <Text style={[styles.hint, { color: "#FF3B30" }]}>Passwords don't match</Text>
            )}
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
              <Text style={styles.updateButtonText}>Update password</Text>
            )}
          </Pressable>

          {message?.type === "success" && (
            <Pressable style={styles.doneButton} onPress={() => router.back()}>
              <Text style={styles.doneButtonText}>Done</Text>
            </Pressable>
          )}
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
    paddingHorizontal: 35,
    paddingTop: 60,
    paddingBottom: 60,
  },
  description: {
    fontSize: 14,
    color: "#8E8E93",
    lineHeight: 20,
    marginBottom: 28,
    marginTop: 4,
  },
  field: {
    marginBottom: 24,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1C1C1E",
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F9FA",
    borderRadius: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#E8E8ED",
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
    marginLeft: 2,
  },
  hintPassed: {
    color: "#34C759",
  },
  messageBanner: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 14,
    marginBottom: 16,
  },
  successBanner: {
    backgroundColor: "#E8F8E8",
  },
  errorBanner: {
    backgroundColor: "#FDEAEA",
  },
  messageText: {
    fontSize: 14,
    fontWeight: "500",
    marginLeft: 10,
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
    paddingVertical: 16,
    paddingHorizontal: 40,
    marginTop: 15,
    alignItems: "center",
    alignSelf: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 6,
  },
  updateButtonDisabled: {
    opacity: 0.5,
  },
  updateButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  doneButton: {
    marginTop: 14,
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 40,
    alignSelf: "center",
    backgroundColor: "#F2F2F7",
    borderRadius: 999,
  },
  doneButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1C1C1E",
  },
});
