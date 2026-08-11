import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/constants/theme";

export interface ConfirmOptions {
  title: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  destructive?: boolean;
  onConfirm: () => void;
}

type ModalState =
  | { type: "success"; title: string; message?: string }
  | { type: "error"; title: string; message?: string }
  | { type: "confirm"; options: ConfirmOptions }
  | null;

interface ModalContextValue {
  showSuccess: (message: string, title?: string) => void;
  showError: (message: unknown, title?: string) => void;
  confirm: (options: ConfirmOptions) => void;
  hide: () => void;
}

const ModalContext = createContext<ModalContextValue>({
  showSuccess: () => {},
  showError: () => {},
  confirm: () => {},
  hide: () => {},
});

export const useAppModal = () => useContext(ModalContext);

const extractError = (err: unknown): string => {
  if (typeof err === "string") return err;
  if (err instanceof Error) return err.message || "Something went wrong";
  return "Something went wrong";
};

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
  const [modal, setModal] = useState<ModalState>(null);
  const scale = useRef(new Animated.Value(0.9)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (modal) {
      scale.setValue(0.9);
      opacity.setValue(0);
      Animated.parallel([
        Animated.spring(scale, {
          toValue: 1,
          useNativeDriver: true,
          friction: 6,
          tension: 60,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [modal]);

  const hide = useCallback(() => setModal(null), []);

  const showSuccess = useCallback(
    (message: string, title = "Nice work!") => setModal({ type: "success", title, message }),
    []
  );

  const showError = useCallback(
    (message: unknown, title = "Hmm, that didn't work") =>
      setModal({ type: "error", title, message: extractError(message) }),
    []
  );

  const confirm = useCallback((options: ConfirmOptions) => setModal({ type: "confirm", options }), []);

  const isConfirm = modal?.type === "confirm";

  const handleConfirmAction = () => {
    if (modal?.type !== "confirm") return;
    const { onConfirm } = modal.options;
    hide();
    onConfirm();
  };

  const handleBackdropPress = () => {
    if (isConfirm) return;
    hide();
  };

  return (
    <ModalContext.Provider value={{ showSuccess, showError, confirm, hide }}>
      {children}
      <Modal visible={!!modal} transparent animationType="fade" onRequestClose={hide}>
        <Pressable style={styles.backdrop} onPress={handleBackdropPress}>
          <Animated.View
            style={[
              styles.card,
              {
                opacity,
                transform: [{ scale }],
              },
            ]}
          >
            {!isConfirm && (
              <Pressable onPress={hide} hitSlop={10} style={styles.closeBtn}>
                <Ionicons name="close" size={20} color={theme.colors.textSecondary} />
              </Pressable>
            )}

            <View
              style={[
                styles.iconWrap,
                modal?.type === "error" && styles.iconWrapError,
                modal?.type === "confirm" && styles.iconWrapConfirm,
              ]}
            >
              <Ionicons
                name={
                  modal?.type === "error"
                    ? "alert-circle"
                    : modal?.type === "confirm"
                    ? "help-circle"
                    : "checkmark-circle"
                }
                size={34}
                color={
                  modal?.type === "error"
                    ? "#E5484D"
                    : modal?.type === "confirm"
                    ? "#FFB020"
                    : "#2FB563"
                }
              />
            </View>

            <Text style={styles.title}>
              {isConfirm ? modal?.options.title : modal?.title}
            </Text>
            {isConfirm ? (
              modal?.options.message ? <Text style={styles.message}>{modal.options.message}</Text> : null
            ) : (
              modal?.message ? <Text style={styles.message}>{modal.message}</Text> : null
            )}

            {isConfirm ? (
              <View style={styles.actionRow}>
                <Pressable onPress={hide} style={[styles.button, styles.buttonGhost]}>
                  <Text style={styles.buttonGhostText}>{modal?.options.cancelText || "Cancel"}</Text>
                </Pressable>
                <Pressable
                  onPress={handleConfirmAction}
                  style={[
                    styles.button,
                    styles.buttonPrimary,
                    modal?.options.destructive && styles.buttonDestructive,
                  ]}
                >
                  <Text style={styles.buttonPrimaryText}>
                    {modal?.options.confirmText || "Confirm"}
                  </Text>
                </Pressable>
              </View>
            ) : (
              <Pressable onPress={hide} style={[styles.button, styles.buttonPrimary]}>
                <Text style={styles.buttonPrimaryText}>Got it</Text>
              </Pressable>
            )}
          </Animated.View>
        </Pressable>
      </Modal>
    </ModalContext.Provider>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(17,17,17,0.45)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  card: {
    width: "100%",
    maxWidth: 340,
    backgroundColor: theme.colors.background,
    borderRadius: theme.radii.lg,
    paddingVertical: 32,
    paddingHorizontal: 28,
    alignItems: "center",
    ...theme.shadowStrong,
  },
  closeBtn: {
    position: "absolute",
    top: 12,
    right: 12,
    padding: 6,
  },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#E8F8E8",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },
  iconWrapError: {
    backgroundColor: "#FDEAEA",
  },
  iconWrapConfirm: {
    backgroundColor: "#FFF3DE",
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: theme.colors.textPrimary,
    textAlign: "center",
  },
  message: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: "center",
    lineHeight: 20,
    marginTop: 10,
  },
  actionRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 24,
    width: "100%",
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: theme.radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPrimary: {
    backgroundColor: theme.colors.black,
  },
  buttonDestructive: {
    backgroundColor: "#E5484D",
  },
  buttonPrimaryText: {
    color: theme.colors.white,
    fontSize: 15,
    fontWeight: "700",
  },
  buttonGhost: {
    backgroundColor: theme.colors.backgroundAlt,
  },
  buttonGhostText: {
    color: theme.colors.textPrimary,
    fontSize: 15,
    fontWeight: "600",
  },
});

export default ModalProvider;