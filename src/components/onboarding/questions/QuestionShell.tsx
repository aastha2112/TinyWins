import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const QuestionShell = ({
  step,
  totalSteps,
  title,
  subtitle,
  children,
  buttonText,
  onPress,
  disabled,
  loading,
}: {
  step: number;
  totalSteps: number;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  buttonText: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
}) => {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.stepLabel}>
          {step + 1} of {totalSteps}
        </Text>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${((step + 1) / totalSteps) * 100}%` },
            ]}
          />
        </View>
      </View>

      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={onPress}
          disabled={disabled || loading}
          style={[
            styles.button,
            (disabled || loading) && styles.buttonDisabled,
          ]}
        >
          <Text style={styles.buttonText}>
            {loading ? "Saving…" : buttonText}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default QuestionShell;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  header: {
    marginBottom: 24,
    gap: 10,
  },
  stepLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#8E8E93",
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: "#F2F2F7",
    overflow: "hidden",
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: "#000",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1A1A1A",
    marginBottom: 8,
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 15,
    color: "#8E8E93",
    lineHeight: 22,
    marginBottom: 8,
  },
  content: {
    flex: 1,
    marginTop: 20,
  },
  contentContainer: {
    paddingBottom: 20,
  },
  footer: {
    paddingVertical: 16,
  },
  button: {
    width: "100%",
    backgroundColor: "#000",
    borderRadius: 999,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
