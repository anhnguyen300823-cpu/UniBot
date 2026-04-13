import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { COLORS } from '../../constants/colors';
import { SPACING, BORDER_RADIUS } from '../../constants/spacing';

export type BadgeVariant = 'safe' | 'match' | 'risk' | 'neutral';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({ label, variant = 'neutral', style }) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'safe':
        return { bg: COLORS.safe + '15', text: COLORS.safe };
      case 'match':
        return { bg: COLORS.match + '15', text: COLORS.match };
      case 'risk':
        return { bg: COLORS.risk + '15', text: COLORS.risk };
      default:
        return { bg: COLORS.borderLight, text: COLORS.textSecondary };
    }
  };

  const colors = getVariantStyles();

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }, style]}>
      <Text style={[styles.text, { color: colors.text }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
