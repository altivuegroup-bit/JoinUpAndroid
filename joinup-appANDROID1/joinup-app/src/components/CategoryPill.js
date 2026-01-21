import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../utils/theme';

const CategoryPill = ({ category, isSelected, onPress, variant = 'default', style }) => {
  if (variant === 'large') {
    return (
      <TouchableOpacity 
        style={[
          styles.largeContainer,
          isSelected && styles.largeSelected,
          style
        ]} 
        onPress={onPress}
        activeOpacity={0.8}
      >
        <View style={[styles.iconContainer, { backgroundColor: category.color + '20' }]}>
          <Ionicons name={category.icon} size={24} color={category.color} />
        </View>
        <Text style={[styles.largeName, isSelected && styles.largeNameSelected]}>
          {category.name}
        </Text>
      </TouchableOpacity>
    );
  }

  if (variant === 'icon') {
    return (
      <TouchableOpacity 
        style={[
          styles.iconVariant,
          isSelected && styles.iconVariantSelected,
          style
        ]} 
        onPress={onPress}
        activeOpacity={0.8}
      >
        <View style={[
          styles.iconCircle, 
          { backgroundColor: isSelected ? category.color : category.color + '15' }
        ]}>
          <Ionicons 
            name={category.icon} 
            size={22} 
            color={isSelected ? Colors.white : category.color} 
          />
        </View>
        <Text style={[
          styles.iconVariantText,
          isSelected && { color: category.color, fontWeight: '600' }
        ]}>
          {category.name}
        </Text>
      </TouchableOpacity>
    );
  }

  // Default pill
  return (
    <TouchableOpacity 
      style={[
        styles.pill,
        isSelected && [styles.pillSelected, { backgroundColor: category.color }],
        style
      ]} 
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Ionicons 
        name={category.icon} 
        size={16} 
        color={isSelected ? Colors.white : category.color} 
      />
      <Text style={[
        styles.pillText,
        isSelected && styles.pillTextSelected
      ]}>
        {category.name}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  // Default pill
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.gray50,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginRight: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  pillSelected: {
    borderColor: 'transparent',
  },
  pillText: {
    ...Typography.small,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  pillTextSelected: {
    color: Colors.white,
    fontWeight: '600',
  },

  // Large variant
  largeContainer: {
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.border,
    minWidth: 90,
    ...Shadows.sm,
  },
  largeSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryMuted,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  largeName: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '500',
    textAlign: 'center',
  },
  largeNameSelected: {
    color: Colors.primary,
    fontWeight: '600',
  },

  // Icon variant
  iconVariant: {
    alignItems: 'center',
    width: 70,
    marginRight: Spacing.sm,
  },
  iconVariantSelected: {},
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  iconVariantText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});

export default CategoryPill;
