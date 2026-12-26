import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  SectionList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AchievementCard } from '@/components/AchievementCard';
import { Avatar } from '@/components/Avatar';
import { Button } from '@/components/Button';
import { Stats } from '@/components/Stats';
import {
  errorCode,
  getRecentAchievements,
  type Achievement,
  type Credentials,
} from '@/lib/api';
import { useStrings, type Strings } from '@/lib/i18n';
import { useSession } from '@/lib/session';
import { colors } from '@/lib/theme';

export default function HomeScreen() {
  const { credentials, days } = useSession();
  if (!credentials) return null;
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.flex}>
      {/* La key reinicia la lista al cambiar de usuario o de periodo. */}
      <AchievementList
        key={`${credentials.username}-${days}`}
        credentials={credentials}
        days={days}
      />
    </SafeAreaView>
  );
}

function AchievementList({ credentials, days }: { credentials: Credentials; days: number }) {
  const { profile, refreshProfile } = useSession();
  const strings = useStrings();
  const { home, errors } = strings;
  const [achievements, setAchievements] = useState<Achievement[] | null>(null);
  const [error, setError] = useState<keyof typeof errors | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(
    () =>
      getRecentAchievements(credentials, days).then(
        (result) => {
          setAchievements(result);
          setError(null);
        },
        (cause: unknown) => setError(errorCode(cause)),
      ),
    [credentials, days],
  );

  useEffect(() => {
    void load();
  }, [load]);

  async function refresh() {
    setRefreshing(true);
    // Si falla el perfil se conserva el anterior; load ya muestra el error de conexión.
    await Promise.all([load(), refreshProfile().catch(() => {})]);
    setRefreshing(false);
  }

  return (
    <SectionList
      contentContainerStyle={styles.list}
      sections={groupByDay(achievements ?? [], strings)}
      keyExtractor={(item) => `${item.id}-${item.hardcore}`}
      renderItem={({ item }) => <AchievementCard achievement={item} />}
      renderSectionHeader={({ section }) => <Text style={styles.day}>{section.title}</Text>}
      stickySectionHeadersEnabled={false}
      ListHeaderComponent={
        <View style={styles.header}>
          <View style={styles.user}>
            <Avatar url={profile?.avatarUrl} size={48} />
            <View style={styles.flex}>
              <Text style={styles.username}>{profile?.username ?? credentials.username}</Text>
              <Text style={styles.subtitle}>{home.period(days)}</Text>
            </View>
          </View>
          <Stats
            items={[
              { label: home.achievements, value: achievements?.length },
              {
                label: home.points,
                value: achievements?.reduce((total, { points }) => total + points, 0),
              },
              {
                label: home.games,
                value: achievements ? new Set(achievements.map((item) => item.gameId)).size : undefined,
              },
            ]}
          />
          {error ? (
            <View style={styles.notice}>
              <Text style={styles.error}>{errors[error]}</Text>
              <Button
                label={refreshing ? home.loading : home.retry}
                disabled={refreshing}
                variant="outline"
                onPress={() => void refresh()}
              />
            </View>
          ) : null}
        </View>
      }
      ListEmptyComponent={
        achievements ? (
          <Text style={styles.empty}>{home.empty}</Text>
        ) : error ? undefined : (
          <ActivityIndicator color={colors.primary} size="large" style={styles.loading} />
        )
      }
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => void refresh()}
          tintColor={colors.primary}
          colors={[colors.primary]}
          progressBackgroundColor={colors.surface}
        />
      }
    />
  );
}

function groupByDay(achievements: Achievement[], strings: Strings) {
  const sections: { title: string; data: Achievement[] }[] = [];
  for (const achievement of achievements) {
    const title = dayTitle(achievement.unlockedAt, strings);
    const last = sections.at(-1);
    if (last?.title === title) last.data.push(achievement);
    else sections.push({ title, data: [achievement] });
  }
  return sections;
}

function dayTitle(date: Date, { home, locale }: Strings): string {
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return home.today;
  if (date.toDateString() === yesterday.toDateString()) return home.yesterday;
  return date.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  list: { padding: 16, gap: 12, width: '100%', maxWidth: 720, alignSelf: 'center' },
  header: { gap: 20 },
  user: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  username: { color: colors.primary, fontSize: 22, fontWeight: '700' },
  subtitle: { color: colors.muted, fontSize: 14 },
  day: { color: colors.heading, fontSize: 16, fontWeight: '700', marginTop: 12 },
  notice: { gap: 12 },
  error: { color: colors.danger, fontSize: 15 },
  empty: { color: colors.text, fontSize: 16, lineHeight: 24, marginTop: 12 },
  loading: { marginTop: 48 },
});
