import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, borderRadius, spacing } from '@/constants/theme';

interface StreakBadgeProps {
  streak: number;
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean;
}

export function StreakBadge({ streak, size = 'medium', showLabel = true }: StreakBadgeProps) {
  const sizeStyles = {
    small: {
      container: { paddingHorizontal: spacing.sm, paddingVertical: spacing.xs },
      icon: 14,
      text: typography.fontSizes.sm,
    },
    medium: {
      container: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
      icon: 18,
      text: typography.fontSizes.md,
    },
    large: {
      container: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
      icon: 24,
      text: typography.fontSizes.xl,
    },
  };

  const currentSize = sizeStyles[size];

  return (
    <View style={[styles.container, currentSize.container]}>
      <Ionicons name="flame" size={currentSize.icon} color={colors.secondary} />
      <Text style={[styles.streak, { fontSize: currentSize.text }]}>{streak}</Text>
      {showLabel && <Text style={styles.label}>day streak</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.full,
    gap: spacing.xs,
  },
  streak: {
    fontWeight: typography.fontWeights.bold,
    color: colors.text,
  },
  label: {
    fontSize: typography.fontSizes.sm,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
  },
});
