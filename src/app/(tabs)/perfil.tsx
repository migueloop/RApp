import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { Segments } from '@/components/Segments';
import { Stats } from '@/components/Stats';
import { useStrings } from '@/lib/i18n';
import { DAY_OPTIONS, useSession, type Language } from '@/lib/session';
import { colors, radius } from '@/lib/theme';

const SITE_URL = 'https://retroachievements.org';

// Cada idioma se muestra con su propio nombre para poder encontrarlo siempre.
const LANGUAGES: { value: Language; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
];

export default function ProfileScreen() {
  const { credentials, profile, days, setDays, language, setLanguage, signOut } = useSession();
  const { profile: strings } = useStrings();
  if (!credentials) return null;
  const username = profile?.username ?? credentials.username;

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.flex}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Avatar url={profile?.avatarUrl} size={96} />
          <Text style={styles.username}>{username}</Text>
          {profile?.motto ? <Text style={styles.motto}>{profile.motto}</Text> : null}
          {profile ? (
            <Text style={styles.muted}>{strings.memberSince(profile.memberSince.getFullYear())}</Text>
          ) : null}
        </View>

        <Stats
          items={[
            { label: 'Hardcore', value: profile?.points },
            { label: 'Softcore', value: profile?.softcorePoints },
            { label: 'RetroPoints', value: profile?.retroPoints },
          ]}
        />

        <View style={styles.section}>
          <Text style={styles.heading}>{strings.periodHeading}</Text>
          <Segments
            options={DAY_OPTIONS.map((value) => ({ value, label: strings.days(value) }))}
            selected={days}
            onSelect={(value) => void setDays(value)}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>{strings.language}</Text>
          <Segments
            options={LANGUAGES}
            selected={language}
            onSelect={(value) => void setLanguage(value)}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>{strings.account}</Text>
          <View style={styles.menu}>
            <MenuRow
              icon="globe-outline"
              label={strings.viewOnWeb}
              onPress={() =>
                void Linking.openURL(`${SITE_URL}/user/${encodeURIComponent(username)}`)
              }
            />
            <View style={styles.separator} />
            <MenuRow
              danger
              icon="log-out-outline"
              label={strings.signOut}
              onPress={() => void signOut()}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

type MenuRowProps = {
  icon: ComponentProps<typeof Ionicons>['name'];
  label: string;
  onPress: () => void;
  danger?: boolean;
};

function MenuRow({ icon, label, onPress, danger = false }: MenuRowProps) {
  const color = danger ? colors.danger : colors.heading;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.menuRow, pressed && styles.menuRowPressed]}
    >
      <Ionicons name={icon} color={color} size={22} />
      <Text style={[styles.menuLabel, { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 16, gap: 28, width: '100%', maxWidth: 720, alignSelf: 'center' },
  hero: { alignItems: 'center', gap: 6, paddingTop: 16 },
  username: { color: colors.primary, fontSize: 26, fontWeight: '700', marginTop: 8 },
  motto: { color: colors.text, fontSize: 15, lineHeight: 22, textAlign: 'center' },
  muted: { color: colors.muted, fontSize: 14 },
  section: { gap: 12 },
  heading: { color: colors.heading, fontSize: 16, fontWeight: '700' },
  menu: { borderRadius: radius.card, backgroundColor: colors.surface, overflow: 'hidden' },
  menuRow: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
  },
  menuRowPressed: { backgroundColor: colors.highlight },
  menuLabel: { fontSize: 16 },
  separator: { height: 1, marginLeft: 52, backgroundColor: colors.highlight },
});
