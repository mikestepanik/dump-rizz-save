import React from 'react';
import { View, TextInput, Pressable, StyleSheet, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '@/constants/theme';

type Props = TextInputProps & {
  onClear?: () => void;
  iconName?: keyof typeof Ionicons.glyphMap;
};

export function SearchInput({ onClear, value, iconName = 'search', ...rest }: Props) {
  return (
    <View style={styles.wrap}>
      <Ionicons name={iconName} size={16} color={colors.textTertiary} style={styles.icon} />
      <TextInput
        {...rest}
        value={value}
        style={styles.input}
        placeholderTextColor={colors.textMuted}
        autoCorrect={false}
        autoCapitalize="none"
      />
      {!!value && onClear && (
        <Pressable hitSlop={10} onPress={onClear}>
          <Ionicons name="close-circle" size={16} color={colors.textTertiary} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  icon: {
    marginRight: spacing.base,
  },
  input: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: typography.size.xl,
    fontFamily: typography.family.regular,
    paddingVertical: 0,
  },
});
