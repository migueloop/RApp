import { Image, StyleSheet, Text, View } from 'react-native';

import type { Achievement } from '@/lib/api';
import { useStrings } from '@/lib/i18n';
import { colors, radius } from '@/lib/theme';

export function AchievementCard({ achievement }: { achievement: Achievement }) {
  const { title, description, points, hardcore, unlockedAt, badgeUrl, gameTitle, consoleName } =
    achievement;
  const { locale, home } = useStrings();
  return (
    <View style={styles.card}>
      <Image
        accessible={false}
        source={{ uri: badgeUrl }}
        style={[styles.badge, hardcore && styles.hardcoreBadge]}
      />
      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.points}>{home.pointsShort(points)}</Text>
        </View>
        <Text style={styles.description}>{description}</Text>
        <Text style={styles.game}>
          {gameTitle} · {consoleName}
        </Text>
        <Text style={styles.meta}>
          {unlockedAt.toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit' })}
          {hardcore ? <Text style={styles.hardcore}> · Hardcore</Text> : null}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: 16,
    padding: 16,
    borderRadius: radius.card,
    backgroundColor: colors.surface,
  },
  badge: { width: 64, height: 64, borderRadius: radius.badge, backgroundColor: colors.sunken },
  // En la web, los logros conseguidos en hardcore llevan un borde dorado.
  hardcoreBadge: { borderWidth: 2, borderColor: colors.secondary },
  body: { flex: 1, gap: 4 },
  row: { flexDirection: 'row', gap: 12 },
  title: { flex: 1, color: colors.primary, fontSize: 16, lineHeight: 22, fontWeight: '600' },
  points: { color: colors.secondary, fontSize: 14, lineHeight: 22, fontWeight: '700' },
  description: { color: colors.text, fontSize: 14, lineHeight: 20 },
  game: { color: colors.muted, fontSize: 13, lineHeight: 18, marginTop: 4 },
  meta: { color: colors.muted, fontSize: 13 },
  hardcore: { color: colors.secondary },
});
