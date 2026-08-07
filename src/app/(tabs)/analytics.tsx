import React, { useEffect, useMemo } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useHabits } from "@/context/HabitsContext";
import { authService } from "@/services/authService";
import { analyticsService } from "@/services/analyticsService";
import Svg, { Rect, Line, Text as SvgText } from "react-native-svg";

const screenWidth = Dimensions.get("window").width;
const CHART_WIDTH = screenWidth - 40;
const CHART_HEIGHT = 160;
const BAR_WIDTH = 28;
const BAR_GAP = (CHART_WIDTH - 7 * BAR_WIDTH) / 8;

const Analytics = () => {
  const { habits, todaysWins } = useHabits();
  const [points, setPoints] = React.useState<number | null>(null);
  const [analyticsData, setAnalyticsData] = React.useState<any>(null);
  const [loading, setLoading] = React.useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      authService
        .getMe()
        .then((res) => setPoints(res.points))
        .catch(() => {}),
      analyticsService
        .getAnalytics()
        .then((data) => setAnalyticsData(data))
        .catch(() => {}),
    ]).finally(() => setLoading(false));
  }, [habits, todaysWins]);

  const overallStats = analyticsData?.overall || {
    bestCurrentStreak: 0,
    overallLongestStreak: 0,
    totalWins: 0,
  };

  const chartData = useMemo(() => {
    const calendars = analyticsData?.overall?.habitsCalendar || [];
    if (calendars.length === 0) return [];

    const today = new Date();
    const days: { label: string; count: number; total: number }[] = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const dateStr = `${year}-${month}-${day}`;

      const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const label = dayLabels[d.getDay()];

      let count = 0;
      let total = 0;
      calendars.forEach((habit: any) => {
        const entry = (habit.calendarHistory || []).find(
          (e: any) => e.date === dateStr
        );
        if (entry) {
          total++;
          if (entry.completed) count++;
        }
      });

      days.push({ label, count, total });
    }
    return days;
  }, [analyticsData]);

  if (loading) {
    return (
      <SafeAreaView style={[styles.screen, styles.centered]}>
        <ActivityIndicator size="large" color="#FF7A45" />
      </SafeAreaView>
    );
  }

  const maxCount = Math.max(...chartData.map((d) => d.count), 1);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Text style={styles.headerTitle}>Your Growth</Text>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {habits.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconWrap}>
              <Ionicons name="analytics-outline" size={44} color="#C9C9C9" />
            </View>
            <Text style={styles.emptyTitle}>
              Insights start with action
            </Text>
            <Text style={styles.emptySub}>
              Create a habit and start logging your tiny wins. Over time, you'll
              see beautiful patterns of progress emerge.
            </Text>
          </View>
        ) : (
          <>
            {overallStats.bestCurrentStreak >= 1 && (
              <View style={styles.fireWrapper}>
                <Ionicons name="flame" size={80} color="#FF7A45" />
                <Text style={styles.streakNumber}>
                  {overallStats.bestCurrentStreak}
                </Text>
                <Text style={styles.streakLabel}>Current Streak</Text>
              </View>
            )}

            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{points ?? "—"}</Text>
                <Text style={styles.statLabel}>Points</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statBox}>
                <Text style={styles.statValue}>
                  {overallStats.overallLongestStreak}
                </Text>
                <Text style={styles.statLabel}>Longest Streak</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{overallStats.totalWins}</Text>
                <Text style={styles.statLabel}>Total Wins</Text>
              </View>
            </View>

            <View style={styles.chartCard}>
              <Text style={styles.chartTitle}>Weekly Trend</Text>
              <Text style={styles.chartSub}>
                Habits completed each day this week
              </Text>
              {chartData.length > 0 && (
                <View style={styles.chartWrapper}>
                  <Svg
                    width={CHART_WIDTH}
                    height={CHART_HEIGHT}
                    viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
                  >
                    {[0.25, 0.5, 0.75, 1].map((frac) => {
                      const y = CHART_HEIGHT - 30 - frac * (CHART_HEIGHT - 50);
                      return (
                        <Line
                          key={frac}
                          x1={0}
                          y1={y}
                          x2={CHART_WIDTH}
                          y2={y}
                          stroke="#F0F0F3"
                          strokeWidth={1}
                        />
                      );
                    })}
                    {chartData.map((day, i) => {
                      const barHeight =
                        day.count > 0
                          ? ((day.count / maxCount) * (CHART_HEIGHT - 60))
                          : 4;
                      const x = BAR_GAP + i * (BAR_WIDTH + BAR_GAP);
                      const y = CHART_HEIGHT - 30 - barHeight;
                      return (
                        <Rect
                          key={day.label}
                          x={x}
                          y={y}
                          width={BAR_WIDTH}
                          height={barHeight}
                          rx={6}
                          fill={day.count > 0 ? "#FF7A45" : "#F0F0F3"}
                        />
                      );
                    })}
                    {chartData.map((day, i) => {
                      const x = BAR_GAP + i * (BAR_WIDTH + BAR_GAP);
                      return (
                        <SvgText
                          key={`label-${day.label}`}
                          x={x + BAR_WIDTH / 2}
                          y={CHART_HEIGHT - 8}
                          fontSize={11}
                          fill="#8E8E93"
                          textAnchor="middle"
                          fontWeight="500"
                        >
                          {day.label}
                        </SvgText>
                      );
                    })}
                    {chartData.map((day, i) => {
                      if (day.count === 0) return null;
                      const barHeight =
                        ((day.count / maxCount) * (CHART_HEIGHT - 60));
                      const x = BAR_GAP + i * (BAR_WIDTH + BAR_GAP);
                      const y = CHART_HEIGHT - 30 - barHeight - 16;
                      return (
                        <SvgText
                          key={`value-${day.label}`}
                          x={x + BAR_WIDTH / 2}
                          y={y}
                          fontSize={12}
                          fill="#1C1C1E"
                          textAnchor="middle"
                          fontWeight="700"
                        >
                          {day.count}
                        </SvgText>
                      );
                    })}
                  </Svg>
                </View>
              )}
            </View>


          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Analytics;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF" },
  centered: { justifyContent: "center", alignItems: "center" },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1A1A1A",
    marginTop: 10,
    marginHorizontal: 20,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    flexGrow: 1,
  },

  // Empty
  emptyState: { alignItems: "center", paddingTop: 80 },
  emptyIconWrap: {
    width: 100,
    height: 100,
    borderRadius: 24,
    backgroundColor: "#F2F2F7",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#222",
    textAlign: "center",
  },
  emptySub: {
    fontSize: 13,
    color: "#8E8E93",
    textAlign: "center",
    marginTop: 6,
    lineHeight: 18,
    paddingHorizontal: 20,
  },

  // Streak
  fireWrapper: { alignItems: "center", marginVertical: 15 },
  streakNumber: { fontSize: 48, fontWeight: "800", color: "#1C1C1E" },
  streakLabel: { fontSize: 13, color: "#8E8E93", fontWeight: "600" },

  // Stats
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FAFAFC",
    borderRadius: 16,
    paddingVertical: 16,
    marginBottom: 20,
  },
  statBox: { flex: 1, alignItems: "center" },
  statDivider: { width: 1, height: 24, backgroundColor: "#E5E5EA" },
  statValue: { fontSize: 18, fontWeight: "700", color: "#1C1C1E" },
  statLabel: { fontSize: 12, color: "#8E8E93", marginTop: 2 },

  // Chart
  chartCard: {
    backgroundColor: "#FAFAFC",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    width: "100%",
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1C1C1E",
    marginBottom: 2,
  },
  chartSub: {
    fontSize: 12,
    color: "#8E8E93",
    marginBottom: 12,
  },
  chartWrapper: {
    alignItems: "center",
  },


});
