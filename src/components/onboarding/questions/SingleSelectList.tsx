import { Pressable, StyleSheet, Text, View } from "react-native";

interface Option {
  label: string;
  emoji?: string;
}

const SingleSelectList = ({
  options,
  selected,
  onSelect,
}: {
  options: Option[];
  selected: string | null;
  onSelect: (label: string) => void;
}) => {
  return (
    <View style={styles.wrap}>
      {options.map((option) => {
        const isSelected = selected === option.label;
        return (
          <Pressable
            key={option.label}
            onPress={() => onSelect(option.label)}
            style={[styles.option, isSelected && styles.optionSelected]}
          >
            {option.emoji ? <Text style={styles.emoji}>{option.emoji}</Text> : null}
            <Text style={[styles.label, isSelected && styles.labelSelected]}>
              {option.label}
            </Text>
            <View style={[styles.radio, isSelected && styles.radioSelected]}>
              {isSelected && <View style={styles.radioDot} />}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
};

export default SingleSelectList;

const styles = StyleSheet.create({
  wrap: {
    gap: 12,
    width: "100%",
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FAFAFC",
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "transparent",
    paddingVertical: 16,
    paddingHorizontal: 16,
    gap: 12,
  },
  optionSelected: {
    backgroundColor: "#F3F0FF",
    borderColor: "#6C5CE7",
  },
  emoji: {
    fontSize: 20,
  },
  label: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: "#1C1C1E",
  },
  labelSelected: {
    color: "#4A3FD1",
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#D1D1D6",
    alignItems: "center",
    justifyContent: "center",
  },
  radioSelected: {
    borderColor: "#6C5CE7",
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#6C5CE7",
  },
});
