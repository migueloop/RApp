import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { errorCode } from '@/lib/api';
import { useStrings } from '@/lib/i18n';
import { useSession } from '@/lib/session';
import { colors, radius } from '@/lib/theme';

export default function LoginScreen() {
  const { chooseUser } = useSession();
  const { login, errors } = useStrings();
  const [username, setUsername] = useState('');
  const [error, setError] = useState<keyof typeof errors | null>(null);
  const [busy, setBusy] = useState(false);

  const ready = username.trim() !== '' && !busy;

  async function submit() {
    if (!ready) return;
    setBusy(true);
    setError(null);
    try {
      await chooseUser(username.trim());
    } catch (cause) {
      setError(errorCode(cause));
      setBusy(false);
    }
  }

  return (
    <SafeAreaView style={styles.flex}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.intro}>
            <Ionicons name="trophy" color={colors.secondary} size={48} />
            <Text style={styles.title}>{login.title}</Text>
            <Text style={styles.text}>{login.intro}</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.label}>{login.username}</Text>
              <TextInput
                accessibilityLabel={login.username}
                autoCapitalize="none"
                autoComplete="username"
                autoCorrect={false}
                onChangeText={setUsername}
                onSubmitEditing={() => void submit()}
                returnKeyType="go"
                style={styles.input}
                submitBehavior="submit"
                value={username}
              />
            </View>
            {error ? (
              <Text accessibilityRole="alert" style={styles.error}>
                {errors[error]}
              </Text>
            ) : null}
            <Button
              label={busy ? login.checking : login.submit}
              disabled={!ready}
              onPress={() => void submit()}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    gap: 32,
    padding: 24,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
  },
  intro: { gap: 8 },
  title: { color: colors.primary, fontSize: 30, fontWeight: '700', marginTop: 8 },
  text: { color: colors.text, fontSize: 16, lineHeight: 24 },
  form: { gap: 20 },
  field: { gap: 8 },
  label: { color: colors.heading, fontSize: 14, fontWeight: '600' },
  input: {
    minHeight: 52,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: radius.control,
    backgroundColor: colors.sunken,
    color: colors.heading,
    fontSize: 16,
  },
  error: { color: colors.danger, fontSize: 14 },
});
