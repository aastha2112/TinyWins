import { StyleSheet, Text, View } from "react-native"
import Svg, { Circle } from "react-native-svg"
import { useHabits } from "@/context/HabitsContext"

const SIZE = 90
const STROKE = 7
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const TodayProgress = () => {
  const { habits, todaysWins } = useHabits()
  const total = habits.length
  const done = habits.filter((h) => todaysWins.includes(h.id)).length
  const pct = total > 0 ? done / total : 0
  const offset = CIRCUMFERENCE * (1 - pct)

  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <Text style={styles.title}>Today's Progress</Text>
        <Text style={styles.subtitle}>
          {done} of {total} wins
        </Text>
      </View>

      <View style={styles.ringWrap}>
        <Svg width={SIZE} height={SIZE}>
          <Circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} stroke="#F0F0F0" strokeWidth={STROKE} fill="none" />
          <Circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            stroke="#000"
            strokeWidth={STROKE}
            fill="none"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            strokeLinecap="round"
            rotation="-90"
            origin={`${SIZE / 2}, ${SIZE / 2}`}
          />
        </Svg>
        <Text style={styles.pct}>{Math.round(pct * 100)}%</Text>
      </View>
    </View>
  )
}

export default TodayProgress

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    height: 150,
    borderRadius: 20,
    backgroundColor: "#FAFAFC",
    paddingHorizontal: 24,
  },
  left: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1A1A1A",
  },
  subtitle: {
    fontSize: 14,
    color: "#8E8E93",
    marginTop: 4,
  },
  ringWrap: {
    alignItems: "center",
    justifyContent: "center",
  },
  pct: {
    position: "absolute",
    fontSize: 18,
    fontWeight: "800",
    color: "#1A1A1A",
  },
})
