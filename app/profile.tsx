import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useAppStore, useLongestStreak, useTodayProgress } from '@/store/useAppStore';
import { colors, typography, spacing, borderRadius, shadows } from '@/constants/theme';

export default function ProfileScreen() {
  const user = useAppStore((state) => state.user);
  const habits = useAppStore((state) => state.habits);
  const updateIdentity = useAppStore((state) => state.updateIdentity);
  const longestStreak = useLongestStreak();
  const { completed, total } = useTodayProgress();

  const [isEditingIdentity, setIsEditingIdentity] = useState(false);
  const [identityDraft, setIdentityDraft] = useState(user?.identityStatement || '');

  const totalCompletions = habits.reduce((sum, h) => sum + h.completionHistory.length, 0);
  const totalStreaks = habits.reduce((sum, h) => sum + h.streak, 0);

  const handleSaveIdentity = async () => {
    if (!identityDraft.trim()) {
      Alert.alert('Identity Required', 'Please enter your identity statement.');
      return;
    }
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    updateIdentity(identityDraft.trim());
    setIsEditingIdentity(false);
  };

  const stats = [
    { label: 'Total Habits', value: habits.length, icon: 'checkmark-circle' },
    { label: 'Longest Streak', value: longestStreak, icon: 'flame' },
    { label: 'Total Completions', value: totalCompletions, icon: 'trophy' },
    { label: 'Active Streaks', value: totalStreaks, icon: 'trending-up' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0).toUpperCase() || '?'}
            </Text>
          </View>
          <Text style={styles.name}>{user?.name || 'User'}</Text>
          <Text style={styles.memberSince}>
            Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'recently'}
          </Text>
        </View>

        <View style={styles.identitySection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Identity</Text>
            <TouchableOpacity
              onPress={() => {
                if (isEditingIdentity) {
                  handleSaveIdentity();
                } else {
                  setIdentityDraft(user?.identityStatement || '');
                  setIsEditingIdentity(true);
                }
              }}
            >
              <Text style={styles.editButton}>
                {isEditingIdentity ? 'Save' : 'Edit'}
              </Text>
            </TouchableOpacity>
          </View>

          {isEditingIdentity ? (
            <View style={styles.identityEditContainer}>
              <TextInput
                style={styles.identityInput}
                value={identityDraft}
                onChangeText={setIdentityDraft}
                placeholder="I am becoming..."
                placeholderTextColor={colors.textMuted}
                multiline
                autoFocus
              />
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setIsEditingIdentity(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.identityCard}>
              <Ionicons name="sparkles" size={24} color={colors.primary} />
              <Text style={styles.identityText}>
                {user?.identityStatement || 'Define who you want to become'}
              </Text>
            </View>
          )}
        </View>

        <Text style={styles.sectionTitle}>Statistics</Text>
        <View style={styles.statsGrid}>
          {stats.map((stat) => (
            <View key={stat.label} style={styles.statCard}>
              <Ionicons
                name={stat.icon as any}
                size={28}
                color={colors.primary}
              />
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Today's Progress</Text>
        <View style={styles.todayCard}>
          <View style={styles.todayProgress}>
            <View style={styles.todayBar}>
              <View
                style={[
                  styles.todayBarFill,
                  { width: `${total > 0 ? (completed / total) * 100 : 0}%` },
                ]}
              />
            </View>
            <Text style={styles.todayText}>
              {completed} of {total} habits completed
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Settings</Text>
        <View style={styles.settingsContainer}>
          {[
            { label: 'Notifications', icon: 'notifications-outline', badge: 'On' },
            { label: 'Dark Mode', icon: 'moon-outline', badge: 'On' },
            { label: 'Export Data', icon: 'download-outline' },
            { label: 'Help & Support', icon: 'help-circle-outline' },
            { label: 'About', icon: 'information-circle-outline' },
          ].map((setting, index) => (
            <TouchableOpacity key={setting.label} style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <Ionicons
                  name={setting.icon as any}
                  size={22}
                  color={colors.textSecondary}
                />
                <Text style={styles.settingLabel}>{setting.label}</Text>
              </View>
              <View style={styles.settingRight}>
                {setting.badge && (
                  <Text style={styles.settingBadge}>{setting.badge}</Text>
                )}
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={colors.textMuted}
                />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.version}>LifeCoach AI v1.0.0</Text>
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
    alignItems: 'center',
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
    ...shadows.lg,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: typography.fontWeights.bold,
    color: colors.background,
  },
  name: {
    fontSize: typography.fontSizes.xxl,
    fontWeight: typography.fontWeights.bold,
    color: colors.text,
  },
  memberSince: {
    fontSize: typography.fontSizes.sm,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  identitySection: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.fontSizes.lg,
    fontWeight: typography.fontWeights.semibold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  editButton: {
    fontSize: typography.fontSizes.md,
    color: colors.primary,
    fontWeight: typography.fontWeights.medium,
  },
  identityCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    ...shadows.sm,
  },
  identityText: {
    flex: 1,
    fontSize: typography.fontSizes.md,
    color: colors.text,
    fontStyle: 'italic',
    lineHeight: typography.fontSizes.md * typography.lineHeights.relaxed,
  },
  identityEditContainer: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...shadows.sm,
  },
  identityInput: {
    fontSize: typography.fontSizes.md,
    color: colors.text,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  cancelButton: {
    marginTop: spacing.sm,
    alignSelf: 'flex-end',
  },
  cancelButtonText: {
    color: colors.textMuted,
    fontSize: typography.fontSizes.sm,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  statCard: {
    width: '47%',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    ...shadows.sm,
  },
  statValue: {
    fontSize: typography.fontSizes.xxl,
    fontWeight: typography.fontWeights.bold,
    color: colors.text,
    marginTop: spacing.sm,
  },
  statLabel: {
    fontSize: typography.fontSizes.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  todayCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    ...shadows.sm,
  },
  todayProgress: {
    gap: spacing.sm,
  },
  todayBar: {
    height: 8,
    backgroundColor: colors.surfaceLight,
    borderRadius: 4,
    overflow: 'hidden',
  },
  todayBarFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  todayText: {
    fontSize: typography.fontSizes.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  settingsContainer: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    marginBottom: spacing.xl,
    ...shadows.sm,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  settingLabel: {
    fontSize: typography.fontSizes.md,
    color: colors.text,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  settingBadge: {
    fontSize: typography.fontSizes.sm,
    color: colors.primary,
    fontWeight: typography.fontWeights.medium,
  },
  version: {
    textAlign: 'center',
    fontSize: typography.fontSizes.sm,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },
  bottomSpacer: {
    height: spacing.xxl,
  },
});
