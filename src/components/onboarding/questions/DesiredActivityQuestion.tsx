import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

const DesiredActivityQuestion = ({
  value,
  onChange,
  examples,
}: {
  value: string;
  onChange: (text: string) => void;
  examples: string[];
}) => {
  const [customMode, setCustomMode] = useState(false);

  const selectExample = (example: string) => {
    setCustomMode(false);
    onChange(example);
  };

  const openCustom = () => {
    setCustomMode(true);
    onChange("");
  };

  return (
    <View style={styles.wrap}>
      <Text style={styles.sectionLabel}>Pick one that fits</Text>
      <View style={styles.chips}>
        {examples.map((example) => {
          const isSelected = !customMode && value === example;
          return (
            <Pressable
              key={example}
              onPress={() => selectExample(example)}
              style={[styles.chip, isSelected && styles.chipSelected]}
            >
              <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
                {example}
              </Text>
            </Pressable>
          );
        })}
        <Pressable
          onPress={openCustom}
          style={[styles.chip, customMode && styles.chipSelected]}
        >
          <Text style={[styles.chipText, customMode && styles.chipTextSelected]}>
            ✍️ Write your own
          </Text>
        </Pressable>
      </View>

      {customMode && (
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChange}
          placeholder="Type what's been on your mind…"
          placeholderTextColor="#B0B0B8"
          multiline
          autoFocus
        />
      )}
    </View>
  );
};

export default DesiredActivityQuestion;

const styles = StyleSheet.create({
  wrap: {
    width: "100%",
    gap: 16,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#8E8E93",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  chip: {
    borderWidth: 1.5,
    borderColor: "#ECECEC",
    backgroundColor: "#FAFAFC",
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  chipSelected: {
    borderColor: "#6C5CE7",
    backgroundColor: "#F3F0FF",
  },
  chipText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1C1C1E",
  },
  chipTextSelected: {
    color: "#4A3FD1",
  },
  input: {
    backgroundColor: "#FAFAFC",
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#ECECEC",
    paddingVertical: 16,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#1C1C1E",
    minHeight: 100,
    textAlignVertical: "top",
  },
});
