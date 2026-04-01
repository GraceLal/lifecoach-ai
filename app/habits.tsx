import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Modal,
  TextInput,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { HabitCard } from '@/components/HabitCard';
import { useAppStore, useHabitsByCategory } from '@/store/useAppStore';
import { HabitCategory } from '@/types';
import { categoryInfo } from '@/data/mockData';
import { colors, typography, spacing, borderRadius, shadows } from '@/constants/theme';

const categories: HabitCategory[] = ['health', 'mind', 'growth'];

export default function HabitsScreen() {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitCategory, setNewHabitCategory] = useState<HabitCategory>('health');
  const [newHabitIdentity, setNewHabitIdentity] = useState('');

  const habitsByCategory = useHabitsByCategory();
  const addHabit = useAppStore((state) => state.addHabit);
  const toggleHabit = useAppStore((state) => state.toggleHabit);
  const deleteHabit = useAppStore((state) => state.deleteHabit);

  const handleAddHabit = async () => {
    if (!newHabitName.trim()) return;

    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addHabit({
      name: newHabitName.trim(),
      category: newHabitCategory,
      identityTag: newHabitIdentity.trim() || `${categoryInfo[newHabitCategory].label.toLowerCase()} person`,
    });

    setNewHabitName('');
    setNewHabitIdentity('');
    setIsModalVisible(false);
  };

  const renderCategorySection = (category: HabitCategory) => {
    const habits = habitsByCategory[category];
    const info = categoryInfo[category];
    const categoryColor = colors[category];

    if (habits.length === 0) return null;

    return (
      <View key={category} style={styles.categorySection}>
        <View style={styles.categoryHeader}>
          <View style={[styles.categoryIcon, { backgroundColor: categoryColor + '20' }]}>
            <Text style={styles.categoryEmoji}>{info.emoji}</Text>
          </View>
          <View>
            <Text style={[styles.categoryTitle, { color: categoryColor }]}>
              {info.label}
            </Text>
            <Text style={styles.categorySubtitle}>
              {habits.filter((h) => h.completedToday).length}/{habits.length} completed
            </Text>
          </View>
        </View>
        {habits.map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            onToggle={() => toggleHabit(habit.id)}
            onDelete={() => deleteHabit(habit.id)}
          />
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.title}>Habits</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setIsModalVisible(true)}
        >
          <Ionicons name="add" size={24} color={colors.background} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {categories.map(renderCategorySection)}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      <Modal
        visible={isModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setIsModalVisible(false)}>
              <Text style={styles.cancelButton}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>New Habit</Text>
            <TouchableOpacity onPress={handleAddHabit}>
              <Text
                style={[
                  styles.saveButton,
                  !newHabitName.trim() && styles.saveButtonDisabled,
                ]}
              >
                Save
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.modalContent}>
            <Text style={styles.inputLabel}>Habit Name</Text>
            <TextInput
              style={styles.textInput}
              placeholder="e.g., Morning Meditation"
              placeholderTextColor={colors.textMuted}
              value={newHabitName}
              onChangeText={setNewHabitName}
              autoFocus
            />

            <Text style={styles.inputLabel}>Category</Text>
            <View style={styles.categorySelector}>
              {categories.map((cat) => {
                const info = categoryInfo[cat];
                const isSelected = newHabitCategory === cat;
                return (
                  <Pressable
                    key={cat}
                    style={[
                      styles.categoryOption,
                      isSelected && {
                        backgroundColor: colors[cat],
                        borderColor: colors[cat],
                      },
                    ]}
                    onPress={() => setNewHabitCategory(cat)}
                  >
                    <Text style={styles.categoryOptionEmoji}>{info.emoji}</Text>
                    <Text
                      style={[
                        styles.categoryOptionText,
                        isSelected && styles.categoryOptionTextSelected,
                      ]}
                    >
                      {info.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.inputLabel}>Identity Tag (optional)</Text>
            <TextInput
              style={styles.textInput}
              placeholder="e.g., mindful person"
              placeholderTextColor={colors.textMuted}
              value={newHabitIdentity}
              onChangeText={setNewHabitIdentity}
            />
            <Text style={styles.inputHint}>
              Who do you become by doing this habit?
            </Text>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: typography.fontSizes.xxl,
    fontWeight: typography.fontWeights.bold,
    color: colors.text,
  },
  addButton: {
    backgroundColor: colors.primary,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.md,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  categorySection: {
    marginBottom: spacing.xl,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  categoryEmoji: {
    fontSize: 20,
  },
  categoryTitle: {
    fontSize: typography.fontSizes.lg,
    fontWeight: typography.fontWeights.semibold,
  },
  categorySubtitle: {
    fontSize: typography.fontSizes.sm,
    color: colors.textMuted,
  },
  bottomSpacer: {
    height: spacing.xxl,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalTitle: {
    fontSize: typography.fontSizes.lg,
    fontWeight: typography.fontWeights.semibold,
    color: colors.text,
  },
  cancelButton: {
    fontSize: typography.fontSizes.md,
    color: colors.textSecondary,
  },
  saveButton: {
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.semibold,
    color: colors.primary,
  },
  saveButtonDisabled: {
    color: colors.textMuted,
  },
  modalContent: {
    padding: spacing.lg,
  },
  inputLabel: {
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.medium,
    color: colors.text,
    marginBottom: spacing.sm,
    marginTop: spacing.lg,
  },
  textInput: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: typography.fontSizes.md,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  inputHint: {
    fontSize: typography.fontSizes.sm,
    color: colors.textMuted,
    marginTop: spacing.xs,
    fontStyle: 'italic',
  },
  categorySelector: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  categoryOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.border,
    gap: spacing.xs,
  },
  categoryOptionEmoji: {
    fontSize: 18,
  },
  categoryOptionText: {
    fontSize: typography.fontSizes.sm,
    fontWeight: typography.fontWeights.medium,
    color: colors.text,
  },
  categoryOptionTextSelected: {
    color: colors.background,
  },
});
