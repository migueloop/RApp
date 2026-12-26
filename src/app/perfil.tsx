import { useEffect, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Button } from '@/components/Button';
import { getProfile, type Credentials, type Profile } from '@/lib/api';
import { DAY_OPTIONS, useSession } from '@/lib/session';
import { colors } from '@/lib/theme';

const SETTINGS_URL = 'https://retroachievements.org/settings';

export default function ProfileScreen() {
  const { loading, credentials } = useSession();
  if (loading) return null;
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
      style={styles.flex}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {credentials ? <Account credentials={credentials} /> : <SignInForm />}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function SignInForm() {
  const { signIn } = useSession();
  const [username, setUsername] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function submit() {
    const credentials = { username: username.trim(), apiKey: apiKey.trim() };
    setSaving(true);
    setError(null);
    try {
      await getProfile(credentials); // comprueba los datos antes de guardarlos
      await signIn(credentials);
    } catch (cause) {
      setError((cause as Error).message);
      setSaving(false);
    }
  }

  return (
    <>
      <Text style={styles.title}>Conecta tu cuenta</Text>
      <Text style={styles.text}>Tu API key se guarda cifrada en este dispositivo.</Text>
      <View style={styles.field}>
        <Text style={styles.label}>Usuario</Text>
        <TextInput
          accessibilityLabel="Usuario"
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={setUsername}
          style={styles.input}
          value={username}
        />
      </View>
      <View style={styles.field}>
        <Text style={styles.label}>API key</Text>
        <TextInput
          accessibilityLabel="API key"
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={setApiKey}
          secureTextEntry
          style={styles.input}
          value={apiKey}
        />
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button
        label={saving ? 'Comprobando…' : 'Guardar'}
        disabled={saving || !username.trim() || !apiKey.trim()}
        onPress={() => void submit()}
      />
      <Pressable accessibilityRole="link" onPress={() => void Linking.openURL(SETTINGS_URL)}>
        <Text style={styles.link}>Buscar mi API key en RetroAchievements</Text>
      </Pressable>
    </>
  );
}

function Account({ credentials }: { credentials: Credentials }) {
  const { days, setDays, signOut } = useSession();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getProfile(credentials).then(
      (result) => active && setProfile(result),
      (cause: Error) => active && setError(cause.message),
    );
    return () => {
      active = false;
    };
  }, [credentials]);

  return (
    <>
      <View style={styles.card}>
        {profile ? (
          <Image accessible={false} source={{ uri: profile.avatarUrl }} style={styles.avatar} />
        ) : (
          <View style={styles.avatar} />
        )}
        <View style={styles.flex}>
          <Text style={styles.username}>{profile?.username ?? credentials.username}</Text>
          {profile ? (
            <>
              <Text style={styles.points}>{profile.points.toLocaleString('es-ES')} puntos</Text>
              {profile.softcorePoints > 0 ? (
                <Text style={styles.text}>
                  {profile.softcorePoints.toLocaleString('es-ES')} en softcore
                </Text>
              ) : null}
              {profile.motto ? <Text style={styles.text}>{profile.motto}</Text> : null}
            </>
          ) : null}
          {error ? <Text style={styles.error}>{error}</Text> : null}
        </View>
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Mostrar logros de los últimos</Text>
        <View style={styles.options}>
          {DAY_OPTIONS.map((option) => {
            const selected = option === days;
            return (
              <Pressable
                key={option}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                onPress={() => void setDays(option)}
                style={[styles.option, selected && styles.optionSelected]}
              >
                <Text style={[styles.optionLabel, selected && styles.optionLabelSelected]}>
                  {option} días
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <Button label="Desconectar cuenta" variant="outline" onPress={() => void signOut()} />
    </>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 16, gap: 20 },
  title: { color: colors.heading, fontSize: 22, fontWeight: '700' },
  text: { color: colors.text, fontSize: 14, lineHeight: 20 },
  field: { gap: 8 },
  label: { color: colors.heading, fontSize: 14, fontWeight: '600' },
  input: {
    minHeight: 48,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: 8,
    backgroundColor: colors.sunken,
    color: colors.heading,
    fontSize: 16,
  },
  link: { color: colors.secondary, fontSize: 16, paddingVertical: 8 },
  error: { color: colors.danger, fontSize: 14 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  avatar: { width: 72, height: 72, borderRadius: 8, backgroundColor: colors.sunken },
  username: { color: colors.primary, fontSize: 20, fontWeight: '700' },
  points: { color: colors.secondary, fontSize: 16, fontWeight: '600' },
  options: { flexDirection: 'row', gap: 8 },
  option: {
    flex: 1,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: 8,
  },
  optionSelected: { borderColor: colors.primary, backgroundColor: colors.highlight },
  optionLabel: { color: colors.text, fontSize: 14 },
  optionLabelSelected: { color: colors.primary, fontWeight: '600' },
});
