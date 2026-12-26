import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius } from '@/lib/theme';

type Props<T> = {
  options: { value: T; label: string }[];
  selected: T;
  onSelect: (value: T) => void;
};

export function Segments<T extends string | number>({ options, selected, onSelect }: Props<T>) {
  return (
    <View accessibilityRole="radiogroup" style={styles.group}>
      {options.map(({ value, label }) => {
        const active = value === selected;
        return (
          <Pressable
            key={value}
            accessibilityRole="radio"
            accessibilityState={{ checked: active }}
            onPress={() => onSelect(value)}
            style={[styles.segment, active && styles.active]}
          >
            <Text style={[styles.label, active && styles.activeLabel]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: radius.control,
    backgroundColor: colors.sunken,
  },
  segment: {
    flex: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.badge,
  },
  active: { backgroundColor: colors.primary },
  label: { color: colors.text, fontSize: 15 },
  activeLabel: { color: colors.sunken, fontWeight: '700' },
});
