import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { Stats } from '@/components/Stats';
import { DAY_OPTIONS, useSession } from '@/lib/session';
import { colors, radius } from '@/lib/theme';

const SITE_URL = 'https://retroachievements.org';

export default function ProfileScreen() {
  const { credentials, profile, days, setDays, signOut } = useSession();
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
            <Text style={styles.muted}>Miembro desde {profile.memberSince.getFullYear()}</Text>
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
          <Text style={styles.heading}>Logros que se muestran en Inicio</Text>
          <View accessibilityRole="radiogroup" style={styles.segments}>
            {DAY_OPTIONS.map((option) => {
              const selected = option === days;
              return (
                <Pressable
                  key={option}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  onPress={() => void setDays(option)}
                  style={[styles.segment, selected && styles.segmentSelected]}
                >
                  <Text style={[styles.segmentLabel, selected && styles.segmentLabelSelected]}>
                    {option} días
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>Cuenta</Text>
          <View style={styles.menu}>
            <MenuRow
              icon="globe-outline"
              label="Ver mi perfil en la web"
              onPress={() =>
                void Linking.openURL(`${SITE_URL}/user/${encodeURIComponent(username)}`)
              }
            />
            <View style={styles.separator} />
            <MenuRow
              danger
              icon="log-out-outline"
              label="Cerrar sesión"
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
  segments: {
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
  segmentSelected: { backgroundColor: colors.primary },
  segmentLabel: { color: colors.text, fontSize: 15 },
  segmentLabelSelected: { color: colors.sunken, fontWeight: '700' },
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
