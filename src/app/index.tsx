import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';

import { AchievementCard } from '@/components/AchievementCard';
import { Button } from '@/components/Button';
import { getRecentAchievements, type Achievement, type Credentials } from '@/lib/api';
import { useSession } from '@/lib/session';
import { colors } from '@/lib/theme';

export default function HomeScreen() {
  const { loading, credentials, days } = useSession();

  if (loading) return <Loading />;
  if (!credentials) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Conecta tu cuenta</Text>
        <Text style={styles.message}>
          Añade tu usuario y tu API key de RetroAchievements para ver tus logros.
        </Text>
        <Button label="Ir a Perfil" onPress={() => router.navigate('/perfil')} />
      </View>
    );
  }
  // La key reinicia la lista al cambiar de usuario o de periodo.
  return (
    <AchievementList
      key={`${credentials.username}-${days}`}
      credentials={credentials}
      days={days}
    />
  );
}

function Loading() {
  return (
    <View style={styles.center}>
      <ActivityIndicator color={colors.primary} size="large" />
    </View>
  );
}

function AchievementList({ credentials, days }: { credentials: Credentials; days: number }) {
  const [achievements, setAchievements] = useState<Achievement[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(
    () =>
      getRecentAchievements(credentials, days).then(
        (result) => {
          setAchievements(result);
          setError(null);
        },
        (cause: Error) => setError(cause.message),
      ),
    [credentials, days],
  );

  useEffect(() => {
    void load();
  }, [load]);

  async function refresh() {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }

  if (error && !achievements) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>{error}</Text>
        <Button
          label={refreshing ? 'Cargando…' : 'Reintentar'}
          disabled={refreshing}
          onPress={() => void refresh()}
        />
      </View>
    );
  }

  if (!achievements) return <Loading />;

  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={achievements}
      keyExtractor={(item) => `${item.id}-${item.hardcore}`}
      renderItem={({ item }) => <AchievementCard achievement={item} />}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.title}>Logros recientes</Text>
          <Text style={styles.subtitle}>Últimos {days} días</Text>
          {error ? <Text style={styles.error}>{error}</Text> : null}
        </View>
      }
      ListEmptyComponent={
        <Text style={styles.message}>
          No hay logros en este periodo. Puedes ampliarlo en Perfil.
        </Text>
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

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', gap: 16, padding: 24 },
  list: { padding: 16, gap: 12 },
  header: { gap: 4, marginBottom: 4 },
  title: { color: colors.heading, fontSize: 22, fontWeight: '700' },
  subtitle: { color: colors.muted, fontSize: 14 },
  message: { color: colors.text, fontSize: 16, lineHeight: 24 },
  error: { color: colors.danger, fontSize: 14 },
});
