import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '@/constants/theme';

type Props = {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
};

export function ScreenHeader({ title, subtitle, right }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.left}>
        <Text style={styles.title}>{title}</Text>
        {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.base,
    paddingBottom: spacing.lg,
    gap: spacing.lg,
  },
  left: {
    flex: 1,
  },
  title: {
    color: colors.textPrimary,
    fontSize: typography.size.h2,
    fontFamily: typography.family.heavy,
    letterSpacing: 0.3,
  },
  subtitle: {
    color: colors.textTertiary,
    fontSize: typography.size.sm,
    fontFamily: typography.family.regular,
    marginTop: 2,
    letterSpacing: 0.2,
  },
});
