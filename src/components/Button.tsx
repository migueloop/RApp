import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius } from '@/lib/theme';

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'outline';
};

export function Button({ label, onPress, disabled = false, variant = 'primary' }: Props) {
  const outline = variant === 'outline';
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        outline && styles.outline,
        (pressed || disabled) && styles.dimmed,
      ]}
    >
      <Text style={[styles.label, outline && styles.outlineLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    paddingHorizontal: 20,
    borderRadius: radius.control,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  outline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.divider },
  dimmed: { opacity: 0.6 },
  label: { color: colors.sunken, fontSize: 16, fontWeight: '600' },
  outlineLabel: { color: colors.text },
});
