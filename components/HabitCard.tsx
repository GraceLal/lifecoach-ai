import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Habit } from '@/types';
import { colors, typography, borderRadius, spacing, shadows } from '@/constants/theme';
import { categoryInfo } from '@/data/mockData';

interface HabitCardProps {
  habit: Habit;
  onToggle: () => void;
  onDelete?: () => void;
}

export function HabitCard({ habit, onToggle, onDelete }: HabitCardProps) {
  const categoryColor = colors[habit.category];
  const info = categoryInfo[habit.category];

  const handleToggle = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onToggle();
  };

  return (
    <View style={[styles.container, habit.completedToday && styles.completedContainer]}>
      <TouchableOpacity
        style={[
          styles.checkbox,
          { borderColor: categoryColor },
          habit.completedToday && { backgroundColor: categoryColor },
        ]}
        onPress={handleToggle}
        activeOpacity={0.7}
      >
        {habit.completedToday && (
          <Ionicons name="checkmark" size={18} color={colors.background} />
        )}
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={[styles.name, habit.completedToday && styles.completedName]}>
          {habit.name}
        </Text>
        <View style={styles.meta}>
          <View style={[styles.categoryBadge, { backgroundColor: categoryColor + '20' }]}>
            <Text style={[styles.categoryText, { color: categoryColor }]}>
              {info.emoji} {info.label}
            </Text>
          </View>
          <Text style={styles.identityTag}>→ {habit.identityTag}</Text>
        </View>
      </View>

      <View style={styles.streakContainer}>
        <Ionicons name="flame" size={16} color={colors.secondary} />
        <Text style={styles.streakText}>{habit.streak}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadows.sm,
  },
  completedContainer: {
    opacity: 0.7,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: borderRadius.sm,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.semibold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  completedName: {
    textDecorationLine: 'line-through',
    color: colors.textSecondary,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  categoryBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  categoryText: {
    fontSize: typography.fontSizes.xs,
    fontWeight: typography.fontWeights.medium,
  },
  identityTag: {
    fontSize: typography.fontSizes.xs,
    color: colors.textMuted,
    fontStyle: 'italic',
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.surfaceLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  streakText: {
    fontSize: typography.fontSizes.sm,
    fontWeight: typography.fontWeights.bold,
    color: colors.text,
  },
});
