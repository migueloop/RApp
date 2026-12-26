import { Image, StyleSheet, Text, View } from 'react-native';

import type { Achievement } from '@/lib/api';
import { colors } from '@/lib/theme';

const formatDate = (date: Date) =>
  date.toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export function AchievementCard({ achievement }: { achievement: Achievement }) {
  return (
    <View style={styles.card}>
      <Image
        accessible={false}
        source={{ uri: achievement.badgeUrl }}
        style={[styles.badge, achievement.hardcore && styles.hardcoreBadge]}
      />
      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.title}>{achievement.title}</Text>
          <Text style={styles.points}>{achievement.points} pts</Text>
        </View>
        <Text style={styles.description}>{achievement.description}</Text>
        <Text style={styles.meta}>
          {achievement.gameTitle} · {achievement.consoleName}
        </Text>
        <Text style={styles.meta}>
          {formatDate(achievement.unlockedAt)}
          {achievement.hardcore ? ' · Hardcore' : ''}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: 12,
    padding: 12,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  badge: { width: 64, height: 64, borderRadius: 4, backgroundColor: colors.sunken },
  hardcoreBadge: { borderWidth: 2, borderColor: colors.secondary },
  body: { flex: 1, gap: 4 },
  row: { flexDirection: 'row', gap: 8, justifyContent: 'space-between' },
  title: { flex: 1, color: colors.primary, fontSize: 16, fontWeight: '600' },
  points: { color: colors.secondary, fontSize: 14, fontWeight: '600' },
  description: { color: colors.text, fontSize: 14, lineHeight: 20 },
  meta: { color: colors.muted, fontSize: 12 },
});
