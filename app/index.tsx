import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { ProgressRing } from '@/components/ProgressRing';
import { StreakBadge } from '@/components/StreakBadge';
import { QuickAction } from '@/components/QuickAction';
import { FadeInView, ScaleInView } from '@/components/AnimatedView';
import { useAppStore, useTodayProgress, useLongestStreak } from '@/store/useAppStore';
import { colors, typography, spacing, borderRadius, shadows } from '@/constants/theme';

export default function DashboardScreen() {
  const router = useRouter();
  const user = useAppStore((state) => state.user);
  const habits = useAppStore((state) => state.habits);
  const { completed, total, percentage } = useTodayProgress();
  const longestStreak = useLongestStreak();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const incompleteHabits = habits.filter((h) => !h.completedToday);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <FadeInView delay={0}>
          <View style={styles.header}>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.name}>{user?.name || 'Friend'}</Text>
            <Text style={styles.identity}>{user?.identityStatement}</Text>
          </View>
        </FadeInView>

        <ScaleInView delay={100}>
          <View style={styles.progressSection}>
            <ProgressRing
              progress={percentage}
              label={`${completed}/${total} habits`}
              sublabel="completed today"
            />
            <View style={styles.streakRow}>
              <StreakBadge streak={longestStreak} size="large" />
            </View>
          </View>
        </ScaleInView>

        <FadeInView delay={200}>
          <View style={styles.insightCard}>
          <View style={styles.insightHeader}>
              <Text style={styles.insightEmoji}>💡</Text>
              <Text style={styles.insightTitle}>Daily Insight</Text>
            </View>
            <Text style={styles.insightText}>
              {percentage >= 80
                ? "You're crushing it today! Keep up the momentum."
                : percentage >= 50
                ? 'Great progress so far. A few more habits to go!'
                : incompleteHabits.length > 0
                ? `Focus on "${incompleteHabits[0].name}" next to build momentum.`
                : 'Start your day strong! Every small action counts.'}
            </Text>
          </View>
        </FadeInView>

        <FadeInView delay={300}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <QuickAction
              icon="checkmark-done"
              label="Complete All"
              sublabel={`${total - completed} remaining`}
              onPress={() => {}}
              variant="primary"
            />
            <QuickAction
              icon="chatbubbles"
              label="Ask Coach"
              sublabel="Get advice"
              onPress={() => router.push('/coach')}
            />
          </View>

          <View style={styles.actionsGrid}>
            <QuickAction
              icon="add-circle"
              label="New Habit"
              onPress={() => router.push('/habits')}
              variant="outline"
            />
            <QuickAction
              icon="stats-chart"
              label="View Stats"
              onPress={() => router.push('/profile')}
              variant="outline"
            />
          </View>
        </FadeInView>

        {incompleteHabits.length > 0 && (
          <FadeInView delay={400}>
            <>
              <Text style={styles.sectionTitle}>Up Next</Text>
              <View style={styles.upNextCard}>
                {incompleteHabits.slice(0, 3).map((habit) => (
                  <View key={habit.id} style={styles.upNextItem}>
                    <View
                      style={[styles.upNextDot, { backgroundColor: colors[habit.category] }]}
                    />
                    <Text style={styles.upNextText}>{habit.name}</Text>
                  </View>
                ))}
                {incompleteHabits.length > 3 && (
                  <Text style={styles.moreText}>
                    +{incompleteHabits.length - 3} more
                  </Text>
                )}
              </View>
            </>
          </FadeInView>
        )}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  header: {
    paddingTop: spacing.lg,
    marginBottom: spacing.xl,
  },
  greeting: {
    fontSize: typography.fontSizes.lg,
    color: colors.textSecondary,
  },
  name: {
    fontSize: typography.fontSizes.xxl,
    fontWeight: typography.fontWeights.bold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  identity: {
    fontSize: typography.fontSizes.md,
    color: colors.primary,
    fontStyle: 'italic',
  },
  progressSection: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  streakRow: {
    marginTop: spacing.lg,
  },
  insightCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    ...shadows.sm,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  insightEmoji: {
    fontSize: 20,
    marginRight: spacing.sm,
  },
  insightTitle: {
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.semibold,
    color: colors.text,
  },
  insightText: {
    fontSize: typography.fontSizes.md,
    color: colors.textSecondary,
    lineHeight: typography.fontSizes.md * typography.lineHeights.relaxed,
  },
  sectionTitle: {
    fontSize: typography.fontSizes.lg,
    fontWeight: typography.fontWeights.semibold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  actionsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  upNextCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  upNextItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  upNextDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: spacing.md,
  },
  upNextText: {
    fontSize: typography.fontSizes.md,
    color: colors.text,
  },
  moreText: {
    fontSize: typography.fontSizes.sm,
    color: colors.textMuted,
    marginTop: spacing.sm,
    fontStyle: 'italic',
  },
  bottomSpacer: {
    height: spacing.xxl,
  },
});
