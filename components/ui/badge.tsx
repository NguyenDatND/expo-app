import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';

interface BadgeProps {
  text: string;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'default';
  style?: ViewStyle;
}

export function Badge({ text, variant = 'default', style }: BadgeProps) {
  const getVariantStyle = () => {
    switch (variant) {
      case 'success':
        return { backgroundColor: '#d4edda', color: '#155724' };
      case 'warning':
        return { backgroundColor: '#fff3cd', color: '#856404' };
      case 'danger':
        return { backgroundColor: '#f8d7da', color: '#721c24' };
      case 'info':
        return { backgroundColor: '#d1ecf1', color: '#0c5460' };
      default:
        return { backgroundColor: '#e9ecef', color: '#495057' };
    }
  };

  const variantStyle = getVariantStyle();

  return (
    <View style={[styles.badge, { backgroundColor: variantStyle.backgroundColor }, style]}>
      <Text style={[styles.badgeText, { color: variantStyle.color }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
});

