import { useMemo } from "react"
import { StyleSheet, Text, View } from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import { Ionicons } from "@expo/vector-icons"

const QUOTES = [
  "Small steps lead to big changes.",
  "You're doing better than you think.",
  "Progress, not perfection.",
  "Be proud of every tiny win.",
  "One day at a time.",
  "You showed up — that's the win.",
  "Consistency > intensity.",
  "Every moment is a fresh start.",
]

const DailyAffirmation = () => {
  const quote = useMemo(() => QUOTES[Math.floor(Math.random() * QUOTES.length)], [])

  return (
    <LinearGradient
      colors={["#FDE7E0", "#FFD6BA", "#FEF3E2"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <Ionicons name="sparkles" size={22} color="#C97A5A" style={styles.icon} />
      <Text style={styles.quote}>{quote}</Text>
    </LinearGradient>
  )
}

export default DailyAffirmation

const styles = StyleSheet.create({
  card: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: 150,
    borderRadius: 20,
    paddingHorizontal: 24,
  },
  icon: {
    marginBottom: 6,
  },
  quote: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4A2A1A",
    textAlign: "center",
    lineHeight: 26,
  },

})
