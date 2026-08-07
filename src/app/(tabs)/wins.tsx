import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useHabits } from "@/context/HabitsContext";
import { analyticsService } from "@/services/analyticsService";

type TabType = "Today" | "Weekly" | "Overall";

const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const Wins = () => {
  const { habits, todaysWins, toggleHabitToday } = useHabits();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<TabType>("Today");
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    analyticsService
      .getAnalytics()
      .then((data) => setAnalyticsData(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [habits, todaysWins]);

  if (loading) {
    return (
      <SafeAreaView style={[styles.screen, styles.centered]}>
        <ActivityIndicator size="large" color="#FF7A45" />
      </SafeAreaView>
    );
  }

  const todayStats = analyticsData?.today || {
    completedCount: 0,
    totalCount: 0,
    empatheticMessage: "Every step counts! 🌱",
    habits: [],
  };
  const weeklyStats = analyticsData?.weekly || [];
  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Text style={styles.headerTitle}>Your Tiny Steps</Text>

      <View style={styles.tabContainer}>
        {(["Today", "Weekly", "Overall"] as TabType[]).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tabButton, activeTab === tab && styles.activeTabButton]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* --- TODAY VIEW --- */}
        {activeTab === "Today" && (
          <View style={styles.fullWidth}>
            {todayStats.habits.length === 0 ? (
              <View style={styles.emptyState}>
                <View style={styles.emptyIconWrap}>
                  <Ionicons name="leaf-outline" size={44} color="#C9C9C9" />
                </View>
                <Text style={styles.emptyTitle}>Today is a fresh page</Text>
                <Text style={styles.emptySub}>
                  No habits yet, and that's completely okay. One small action is enough to begin.
                </Text>
              </View>
            ) : (
              todayStats.habits.map((habit: any) => (
                <Pressable
                  key={habit.id}
                  onPress={() => router.push(`/edit-habit/${habit.id}`)}
                >
                  <View style={styles.habitCard}>
                    <View style={[styles.habitIconWrap, { backgroundColor: habit.color ?? "#FAFAFC" }]}>
                      <Text style={{ fontSize: 18 }}>{habit.icon || "🎯"}</Text>
                    </View>
                    <Text style={styles.habitTitle}>{habit.title}</Text>
                    <TouchableOpacity
                      onPress={() => toggleHabitToday(habit.id)}
                      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                      <Ionicons
                        name={todaysWins.includes(habit.id) ? "checkmark-circle" : "ellipse-outline"}
                        size={28}
                        color={todaysWins.includes(habit.id) ? "#4CD964" : "#D1D1D6"}
                      />
                    </TouchableOpacity>
                  </View>
                </Pressable>
              ))
            )}
          </View>
        )}

        {/* --- WEEKLY VIEW --- */}
        {activeTab === "Weekly" && (
          <View style={styles.fullWidth}>
            {weeklyStats.length === 0 ? (
              <View style={styles.emptyState}>
                <View style={styles.emptyIconWrap}>
                  <Ionicons name="calendar-outline" size={44} color="#C9C9C9" />
                </View>
                <Text style={styles.emptyTitle}>Your week is waiting for its first tiny win</Text>
                <Text style={styles.emptySub}>
                  When you complete habits, you'll see moments of progress appear here, one day at a time.
                </Text>
              </View>
            ) : (
              weeklyStats.map((habit: any) => (
                <Pressable
                  key={habit.id}
                  onPress={() => router.push(`/edit-habit/${habit.id}`)}
                >
                  <View style={styles.weeklyHabitRow}>
                    <View style={styles.weeklyHabitHeader}>
                      <View style={[styles.miniIconWrap, { backgroundColor: habit.color ?? "#E5E5EA" }]}>
                        <Text style={{ fontSize: 14 }}>{habit.icon || "⭐️"}</Text>
                      </View>
                      <Text style={styles.weeklyHabitTitle} numberOfLines={1}>
                        {habit.title}
                      </Text>
                    </View>
                    <View style={styles.weekBubbleRow}>
                      {dayLabels.map((day) => {
                        const dayHistory = habit.history?.[day] || { isScheduled: false, status: "PENDING" };
                        let bubbleColor = "#F2F2F7";
                        let iconName: any = null;

                        if (dayHistory.status === "COMPLETED") {
                          bubbleColor = habit.color || "#4CD964";
                          iconName = "checkmark";
                        } else if (dayHistory.isScheduled) {
                          bubbleColor = "#E8E8ED";
                        }

                        return (
                          <View key={day} style={styles.dayBubbleContainer}>
                            <Text style={styles.dayLabelText}>{day}</Text>
                            <View style={[styles.statusBubble, { backgroundColor: bubbleColor }]}>
                              {iconName && <Ionicons name={iconName} size={12} color="#fff" />}
                            </View>
                          </View>
                        );
                      })}
                    </View>
                  </View>
                </Pressable>
              ))
            )}
          </View>
        )}

        {/* --- OVERALL VIEW --- */}
        {activeTab === "Overall" && (
          <View style={styles.fullWidth}>
            {habits.length === 0 ? (
              <View style={styles.emptyState}>
                <View style={styles.emptyIconWrap}>
                  <Ionicons name="trophy-outline" size={44} color="#C9C9C9" />
                </View>
                <Text style={styles.emptyTitle}>Every journey starts with a single tiny win</Text>
                <Text style={styles.emptySub}>
                  Create your first habit, and we'll begin building a gentle picture of your progress over time.
                </Text>
              </View>
            ) : (
              <>
                {(analyticsData?.overall?.habitsCalendar || []).length > 0 && (
                  (analyticsData?.overall?.habitsCalendar || []).map((habit: any) => (
                    <Pressable
                      key={habit.id}
                      onPress={() => router.push(`/edit-habit/${habit.id}`)}
                    >
                      <View style={styles.calendarCard}>
                        <View style={styles.calendarHeader}>
                          <View style={[styles.miniIconWrap, { backgroundColor: habit.color ?? "#E5E5EA" }]}>
                            <Text style={{ fontSize: 13 }}>{habit.icon || "⭐️"}</Text>
                          </View>
                          <Text style={styles.calendarHabitTitle}>{habit.title}</Text>
                        </View>
                        <View style={styles.gridContainer}>
                          {(habit.calendarHistory || []).map((day: any) => (
                            <View
                              key={day.date}
                              style={[
                                styles.calendarDot,
                                { backgroundColor: day.completed ? habit.color || "#4CD964" : "#F0F0F3" },
                              ]}
                            />
                          ))}
                        </View>
                        <Text style={styles.calendarFooter}>Last 30 days</Text>
                      </View>
                    </Pressable>
                  ))
                )}
              </>
            )}
          </View>
        )}
      </ScrollView>

      <Pressable style={styles.fab} onPress={() => router.push('/create-habit')}>
        <Ionicons name="add" size={30} color="#fff" />
      </Pressable>
    </SafeAreaView>
  );
};

export default Wins;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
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
    paddingBottom: 140,
    flexGrow: 1,
  },
  fullWidth: { width: "100%" },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#F2F2F7",
    borderRadius: 12,
    padding: 4,
    marginHorizontal: 20,
    marginTop: 12,
    marginBottom: 16,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 8,
  },
  activeTabButton: {
    backgroundColor: "#FFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: { fontSize: 14, fontWeight: "600", color: "#8E8E93" },
  activeTabText: { color: "#1C1C1E" },

  // Today
  habitCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FAFAFC",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  habitIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  habitTitle: { flex: 1, fontSize: 15, fontWeight: "600", color: "#1C1C1E" },

  // Weekly
  weeklyHabitRow: {
    backgroundColor: "#FAFAFC",
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  weeklyHabitHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  miniIconWrap: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  weeklyHabitTitle: { fontSize: 14, fontWeight: "600", color: "#1C1C1E", flex: 1 },
  weekBubbleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dayBubbleContainer: { alignItems: "center" },
  dayLabelText: {
    fontSize: 11,
    color: "#8E8E93",
    marginBottom: 4,
    fontWeight: "500",
  },
  statusBubble: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },

  // Overall
  calendarCard: {
    backgroundColor: "#FAFAFC",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    width: "100%",
  },
  calendarHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  calendarHabitTitle: { fontSize: 14, fontWeight: "700", color: "#1C1C1E", marginLeft: 4 },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    justifyContent: "flex-start",
    paddingVertical: 4,
  },
  calendarDot: {
    width: 24,
    height: 24,
    borderRadius: 6,
  },
  calendarFooter: {
    fontSize: 10,
    color: "#8E8E93",
    marginTop: 8,
    textAlign: "right",
  },

  // Empty
  emptyState: { alignItems: "center", paddingTop: 60 },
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

  // FAB
  fab: {
    position: "absolute",
    bottom: 110,
    right: 20,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#232323",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },
});
