import { StyleSheet, Text, View } from 'react-native';

import { useStrings } from '@/lib/i18n';
import { colors, radius } from '@/lib/theme';

type Stat = { label: string; value: number | undefined };

export function Stats({ items }: { items: Stat[] }) {
  const { locale } = useStrings();
  return (
    <View style={styles.card}>
      {items.map(({ label, value }) => (
        <View key={label} style={styles.item}>
          <Text adjustsFontSizeToFit numberOfLines={1} style={styles.value}>
            {value === undefined ? '–' : value.toLocaleString(locale)}
          </Text>
          <Text style={styles.label}>{label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    borderRadius: radius.card,
    backgroundColor: colors.surface,
  },
  item: { flex: 1, gap: 2 },
  value: { color: colors.secondary, fontSize: 22, fontWeight: '700', fontVariant: ['tabular-nums'] },
  label: { color: colors.muted, fontSize: 13 },
});
