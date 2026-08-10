import React, { useCallback, useEffect, useState } from "react";
import {
  Dimensions,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { theme } from "../theme";

const { colors, typography, spacing, radius, shadows } = theme;

type TabId = "home" | "trades" | "wallet" | "profile";
type AppointmentStatus = "Pending" | "Active" | "Terminated";
type AppointmentFilter = "all" | AppointmentStatus;

type AIInsight = {
  id: string;
  icon: string;
  title: string;
  description: string;
  value: string;
  change: number;
  trend: "up" | "down";
  state: "idle" | "loading" | "updated" | "error";
  lastUpdated: string;
};

interface DashboardScreenProps {
  userName?: string;
  commitCoins?: number;
  onBack?: () => void;
}

export function DashboardScreen({
  userName = "Rajesh Kumar",
  commitCoins: initialCoins = 75,
  onBack,
}: DashboardScreenProps) {
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [commitCoins, setCommitCoins] = useState(initialCoins);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [showCoinAnimation, setShowCoinAnimation] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<AppointmentFilter>("all");
  const [aiInsights, setAiInsights] = useState<AIInsight[]>([ 
    {
      id: "demand",
      icon: "📊",
      title: "Demand & Supply Trends",
      description: "Live commodity trend overview",
      value: "High Demand",
      change: 12.5,
      trend: "up",
      state: "idle",
      lastUpdated: "Just now",
    },
    {
      id: "sell",
      icon: "🧠",
      title: "Best Time to Sell",
      description: "AI suggests optimal sell window",
      value: "Next 48 hours",
      change: 8.3,
      trend: "up",
      state: "idle",
      lastUpdated: "2 min ago",
    },
    {
      id: "advances",
      icon: "💰",
      title: "Advances Issued",
      description: "Total advances this month",
      value: "₹45,000",
      change: 15.2,
      trend: "up",
      state: "idle",
      lastUpdated: "5 min ago",
    },
    {
      id: "settlements",
      icon: "📈",
      title: "Pending Settlements",
      description: "Awaiting settlement completion",
      value: "3 Pending",
      change: -5.1,
      trend: "down",
      state: "idle",
      lastUpdated: "10 min ago",
    },
  ]);

  const mockAppointments: Array<{ id: string; title: string; status: AppointmentStatus }> = [
    { id: "a1", title: "Inspection - Batch R2024", status: "Pending" },
    { id: "a2", title: "Buyer Meeting", status: "Active" },
    { id: "a3", title: "Follow-up with Trader", status: "Active" },
    { id: "a4", title: "Transport Completed", status: "Terminated" },
    { id: "a5", title: "New Lead", status: "Pending" },
  ];

  const appointmentCounts: Record<AppointmentStatus, number> = {
    Pending: mockAppointments.filter((appointment) => appointment.status === "Pending").length,
    Active: mockAppointments.filter((appointment) => appointment.status === "Active").length,
    Terminated: mockAppointments.filter((appointment) => appointment.status === "Terminated").length,
  };

  const filteredAppointments =
    selectedStatus === "all"
      ? mockAppointments
      : mockAppointments.filter((appointment) => appointment.status === selectedStatus);

  const toggleStatus = (status: AppointmentStatus) => {
    setSelectedStatus((prev) => (prev === status ? "all" : status));
  };

  const refreshData = useCallback(() => {
    setIsRefreshing(true);
    setAiInsights((prev) =>
      prev.map((insight) => ({
        ...insight,
        state: "loading",
      })),
    );

    setTimeout(() => {
      setAiInsights((prev) =>
        prev.map((insight) => {
          const newChange = parseFloat((Math.random() * 20 - 5).toFixed(1));
          return {
            ...insight,
            change: newChange,
            trend: newChange > 0 ? "up" : "down",
            state: "updated",
            lastUpdated: "Just now",
          };
        }),
      );
      setIsRefreshing(false);

      setTimeout(() => {
        setAiInsights((prev) =>
          prev.map((insight) => ({
            ...insight,
            state: "idle",
          })),
        );
      }, 2000);
    }, 1500);
  }, []);

  useEffect(() => {
    if (!autoRefresh) {
      return;
    }

    const interval = setInterval(() => {
      refreshData();
    }, 10000);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshData]);

  const addCoins = (amount: number) => {
    setShowCoinAnimation(true);
    setTimeout(() => {
      setCommitCoins((prev) => prev + amount);
      setShowCoinAnimation(false);
    }, 800);
  };

  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const initials = userName
    .split(" ")
    .map((segment) => segment[0])
    .join("")
    .toUpperCase();

  const tabItems: Array<{ id: TabId; label: string; icon: string }> = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "trades", label: "Trades", icon: "📈" },
    { id: "wallet", label: "Wallet", icon: "💼" },
    { id: "profile", label: "Profile", icon: "👤" },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.background} />
      <View style={styles.decorativeCircleGold} />
      <View style={styles.decorativeCircleBlue} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.topSection}>
          {onBack ? (
            <Pressable onPress={onBack} style={styles.backButton}>
              <Text style={styles.backButtonIcon}>←</Text>
            </Pressable>
          ) : null}

          <View style={styles.greetingRow}>
            <View style={styles.profileRow}>
              <View style={styles.avatarWrapper}>
                <View style={styles.avatarCircle}>
                  <Text style={styles.avatarInitials}>{initials}</Text>
                </View>
              </View>
              <View>
                <Text style={styles.greetingLabel}>Welcome back,</Text>
                <Text style={styles.greetingTitle}>{userName.split(" ")[0]}!</Text>
              </View>
            </View>

            <View style={styles.logoCircle}>
              <Text style={styles.logoEmoji}>✨</Text>
            </View>
          </View>

          <View style={styles.topActionsRow}>
            <Pressable
              style={[
                styles.iconButton,
                autoRefresh ? styles.autoRefreshActive : null,
              ]}
              onPress={() => setAutoRefresh((prev) => !prev)}>
              <Text style={[styles.iconButtonText, autoRefresh ? styles.autoRefreshText : null]}>🧠</Text>
            </Pressable>
            <Pressable style={styles.iconButton} onPress={refreshData}>
              <Text style={styles.iconButtonText}>{isRefreshing ? "⟳" : "⟳"}</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.walletCard}>
          <View style={styles.walletCardHeader}>
            <View>
              <Text style={styles.walletLabel}>Your Wallet</Text>
              <View style={styles.walletValueRow}>
                <Text style={styles.walletEmoji}>💰</Text>
                <Text style={styles.walletValue}>{commitCoins}</Text>
                <Text style={styles.walletSubtitle}>Commit Coins</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.walletActionButton}>
              <Text style={styles.walletActionIcon}>→</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.walletLinkButton}>
            <Text style={styles.walletLinkText}>View Transaction History →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.taglineRow}>
          <Text style={styles.taglineText}>
            "Empowering producers, traders, and agents — powered by AI."
          </Text>
        </View>

        <View style={styles.appointmentSection}>
          <View style={styles.insightsHeaderRow}>
            <Text style={styles.sectionHeading}>Appointments</Text>
            <View style={styles.filterPillRow}>
              {(["Pending", "Active", "Terminated"] as AppointmentStatus[]).map((status) => {
                const isActive = selectedStatus === status;
                return (
                  <TouchableOpacity
                    key={status}
                    onPress={() => toggleStatus(status)}
                    style={[styles.filterPill, isActive ? styles.filterPillActive : null]}>
                    <Text style={[styles.filterPillText, isActive ? styles.filterPillTextActive : null]}>
                      {status} ({appointmentCounts[status]})
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {selectedStatus !== "all" ? (
            <View style={styles.appointmentListCard}>
              <View style={styles.appointmentListHeader}>
                <Text style={styles.appointmentListTitle}>Appointments — {selectedStatus}</Text>
                <TouchableOpacity onPress={() => setSelectedStatus("all")}>
                  <Text style={styles.appointmentListClear}>Clear</Text>
                </TouchableOpacity>
              </View>
              {filteredAppointments.map((appointment) => (
                <View key={appointment.id} style={styles.appointmentItem}>
                  <Text style={styles.appointmentItemTitle}>{appointment.title}</Text>
                  <Text style={styles.appointmentItemStatus}>{appointment.status}</Text>
                </View>
              ))}
            </View>
          ) : null}
        </View>

        <View style={styles.insightsHeaderRow}>
          <View style={styles.insightsTitleRow}>
            <Text style={styles.sectionHeading}>AI Insights</Text>
            {autoRefresh ? <View style={styles.liveBadge}><Text style={styles.liveBadgeText}>Live</Text></View> : null}
          </View>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.insightsGrid}>
          {aiInsights.map((insight) => {
            const trendColor = insight.trend === "up" ? colors.statusSuccess : colors.statusError;
            return (
              <View key={insight.id} style={styles.insightCard}>
                {insight.state === "loading" ? <View style={styles.insightLoadingStripe} /> : null}
                <View style={styles.insightRow}>
                  <View style={styles.insightIconWrapper}>
                    <Text style={styles.insightIcon}>{insight.icon}</Text>
                  </View>
                  <View style={styles.insightTextColumn}>
                    <Text style={styles.insightTitle}>{insight.title}</Text>
                    <Text style={styles.insightDescription}>{insight.description}</Text>
                    <View style={styles.insightValueRow}>
                      <Text style={styles.insightValue}>{insight.value}</Text>
                      <View style={[styles.insightTrendBadge, { backgroundColor: `${trendColor}20` }]}> 
                        <Text style={[styles.insightTrendText, { color: trendColor }]}> 
                          {insight.trend === "up" ? "↗" : "↘"} {Math.abs(insight.change)}%
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.insightTimestamp}>⏱ {insight.lastUpdated}</Text>
                  </View>
                </View>
              </View>
            );
          })}
        </View>

        <TouchableOpacity style={styles.rewardButton} onPress={() => addCoins(3)}>
          <Text style={styles.rewardButtonText}>✨ Simulate Coin Reward (+3)</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.bottomNav}> 
        <View style={styles.bottomNavInner}>
          {tabItems.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                onPress={() => setActiveTab(tab.id)}
                style={styles.bottomNavItem}>
                <View style={styles.bottomNavIconWrapper}>
                  <Text style={[styles.bottomNavIcon, isActive ? styles.bottomNavIconActive : null]}>
                    {tab.icon}
                  </Text>
                </View>
                <Text style={[styles.bottomNavLabel, isActive ? styles.bottomNavLabelActive : null]}>{tab.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {showCoinAnimation ? <View style={styles.coinAnimationOverlay} /> : null}
    </SafeAreaView>
  );
}

const windowWidth = Dimensions.get("window").width;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.gradientStart,
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.gradientStart,
  },
  decorativeCircleGold: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "rgba(255, 215, 0, 0.1)",
    top: -80,
    left: -80,
  },
  decorativeCircleBlue: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "rgba(0, 62, 109, 0.1)",
    bottom: -80,
    right: -80,
  },
  scrollContent: {
    paddingBottom: 140,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  topSection: {
    marginBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 215, 0, 0.25)",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  backButtonIcon: {
    fontSize: 18,
    color: colors.accentGold,
  },
  greetingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatarWrapper: {
    marginRight: 12,
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: colors.accentGold,
    backgroundColor: colors.accentGold,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 5,
  },
  avatarInitials: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.md,
    color: colors.textInverse,
    fontWeight: "700",
  },
  greetingLabel: {
    fontFamily: typography.fonts.subheading,
    fontSize: typography.sizes.sm,
    color: colors.bluePrimary,
  },
  greetingTitle: {
    fontFamily: typography.fonts.subheading,
    fontSize: typography.sizes['2xl'],
    color: colors.bluePrimary,
    fontWeight: "700",
  },
  logoCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surfacePrimary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 6,
  },
  logoEmoji: {
    fontSize: 20,
    color: colors.accentGold,
  },
  topActionsRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: colors.borderDefault,
    alignItems: "center",
    justifyContent: "center",
  },
  autoRefreshActive: {
    borderColor: colors.accentGold,
    backgroundColor: "rgba(255, 215, 0, 0.18)",
  },
  iconButtonText: {
    fontSize: 18,
    color: colors.bluePrimary,
  },
  autoRefreshText: {
    color: colors.accentGold,
  },
  walletCard: {
    borderRadius: radius['3xl'],
    padding: 24,
    marginBottom: 20,
    backgroundColor: colors.surfacePrimary,
    borderWidth: 1,
    borderColor: "rgba(255, 215, 0, 0.18)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 25,
    elevation: 10,
  },
  walletCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 18,
  },
  walletLabel: {
    fontFamily: typography.fonts.caption,
    fontSize: typography.sizes.sm,
    color: "rgba(0, 62, 109, 0.7)",
    marginBottom: 6,
  },
  walletValueRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 8,
  },
  walletEmoji: {
    fontSize: 28,
  },
  walletValue: {
    fontFamily: typography.fonts.subheading,
    fontWeight: "700",
    fontSize: typography.sizes['3xl'],
    color: colors.bluePrimary,
  },
  walletSubtitle: {
    fontFamily: typography.fonts.subheading,
    fontSize: typography.sizes.lg,
    fontWeight: "600",
    color: colors.bluePrimary,
  },
  walletActionButton: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.9)",
  },
  walletActionIcon: {
    fontSize: 18,
    color: colors.bluePrimary,
  },
  walletLinkButton: {
    alignSelf: "flex-start",
  },
  walletLinkText: {
    fontFamily: typography.fonts.caption,
    fontSize: typography.sizes.sm,
    color: colors.bluePrimary,
    textDecorationLine: "underline",
  },
  taglineRow: {
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  taglineText: {
    fontFamily: typography.fonts.caption,
    fontSize: typography.sizes.sm,
    color: "rgba(0, 62, 109, 0.7)",
    lineHeight: typography.sizes.sm * typography.lineHeights.relaxed,
    textAlign: "center",
    fontStyle: "italic",
  },
  appointmentSection: {
    marginBottom: 24,
  },
  filterPillRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-end",
    gap: 8,
    marginTop: 8,
  },
  filterPill: {
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "rgba(255,255,255,0.85)",
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  filterPillActive: {
    backgroundColor: "rgba(255, 215, 0, 0.18)",
    borderColor: colors.accentGold,
  },
  filterPillText: {
    fontFamily: typography.fonts.caption,
    fontSize: typography.sizes.xs,
    color: "rgba(0, 62, 109, 0.8)",
  },
  filterPillTextActive: {
    color: colors.bluePrimary,
    fontWeight: "600",
  },
  appointmentListCard: {
    borderRadius: radius['2xl'],
    backgroundColor: colors.surfacePrimary,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: 16,
    marginTop: 8,
  },
  appointmentListHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  appointmentListTitle: {
    fontFamily: typography.fonts.subheading,
    fontSize: typography.sizes.sm,
    fontWeight: "600",
    color: colors.bluePrimary,
  },
  appointmentListClear: {
    fontFamily: typography.fonts.caption,
    fontSize: typography.sizes.xs,
    color: "rgba(0, 62, 109, 0.7)",
  },
  appointmentItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0, 62, 109, 0.08)",
  },
  appointmentItemTitle: {
    fontFamily: typography.fonts.caption,
    fontSize: typography.sizes.sm,
    color: colors.bluePrimary,
    flex: 1,
    marginRight: 8,
  },
  appointmentItemStatus: {
    fontFamily: typography.fonts.caption,
    fontSize: typography.sizes.xs,
    color: "rgba(0, 62, 109, 0.7)",
  },
  insightsHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  insightsTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  sectionHeading: {
    fontFamily: typography.fonts.subheading,
    fontSize: typography.sizes.xl,
    fontWeight: "600",
    color: colors.bluePrimary,
  },
  liveBadge: {
    borderRadius: radius.full,
    backgroundColor: colors.accentGold,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  liveBadgeText: {
    fontFamily: typography.fonts.caption,
    fontSize: typography.sizes.xs,
    fontWeight: "600",
    color: colors.textInverse,
  },
  seeAllText: {
    fontFamily: typography.fonts.caption,
    fontSize: typography.sizes.sm,
    color: "rgba(0, 62, 109, 0.6)",
  },
  insightsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  insightCard: {
    width: windowWidth / 2 - 24,
    minWidth: 160,
    borderRadius: radius['2xl'],
    backgroundColor: colors.surfacePrimary,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: 18,
    marginBottom: 12,
    overflow: "hidden",
  },
  insightLoadingStripe: {
    position: "absolute",
    left: -80,
    top: 0,
    width: 120,
    height: "100%",
    backgroundColor: "rgba(255, 215, 0, 0.12)",
    transform: [{ rotate: "25deg" }],
  },
  insightRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  insightIconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 24,
    backgroundColor: colors.surfacePrimary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  insightIcon: {
    fontSize: 28,
  },
  insightTextColumn: {
    flex: 1,
  },
  insightTitle: {
    fontFamily: typography.fonts.subheading,
    fontSize: typography.sizes.base,
    fontWeight: "600",
    color: colors.bluePrimary,
    marginBottom: 4,
  },
  insightDescription: {
    fontFamily: typography.fonts.caption,
    fontSize: typography.sizes.sm,
    color: "rgba(0, 62, 109, 0.7)",
    marginBottom: 10,
  },
  insightValueRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 10,
  },
  insightValue: {
    fontFamily: typography.fonts.label,
    fontSize: typography.sizes.base,
    fontWeight: "700",
    color: colors.bluePrimary,
  },
  insightTrendBadge: {
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  insightTrendText: {
    fontFamily: typography.fonts.label,
    fontSize: typography.sizes.xs,
    fontWeight: "600",
  },
  insightTimestamp: {
    fontFamily: typography.fonts.caption,
    fontSize: typography.sizes.xs,
    color: "rgba(0, 62, 109, 0.5)",
  },
  rewardButton: {
    marginTop: 12,
    marginBottom: 40,
    backgroundColor: "rgba(255, 215, 0, 0.16)",
    borderRadius: radius.xl,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  rewardButtonText: {
    fontFamily: typography.fonts.label,
    fontSize: typography.sizes.base,
    fontWeight: "700",
    color: colors.bluePrimary,
  },
  bottomNav: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.6)",
    backgroundColor: "rgba(255,255,255,0.88)",
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  bottomNavInner: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  bottomNavItem: {
    alignItems: "center",
    width: (windowWidth - 64) / 4,
  },
  bottomNavIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  bottomNavIcon: {
    fontSize: 20,
    color: "rgba(0, 62, 109, 0.6)",
  },
  bottomNavIconActive: {
    color: colors.accentGold,
  },
  bottomNavLabel: {
    fontFamily: typography.fonts.caption,
    fontSize: typography.sizes.xs,
    color: "rgba(0, 62, 109, 0.6)",
  },
  bottomNavLabelActive: {
    color: colors.accentGold,
    fontWeight: "600",
  },
  coinAnimationOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255, 215, 0, 0.08)",
  },
});
