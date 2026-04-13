import React from 'react';
import { View, StyleSheet, ViewStyle, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { COLORS } from '../../constants/colors';
import { SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/spacing';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  glass?: boolean;
  onPress?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, style, glass = false }) => {
  if (glass && Platform.OS !== 'web') {
    return (
      <View style={[styles.container, styles.glassContainer, style]}>
        <BlurView intensity={20} tint="light" style={styles.blur}>
          {children}
        </BlurView>
      </View>
    );
  }

  return (
    <View style={[styles.container, styles.card, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  card: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    ...SHADOWS.sm,
  },
  glassContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  blur: {
    padding: SPACING.lg,
  },
});
