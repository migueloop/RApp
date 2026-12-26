import Ionicons from '@expo/vector-icons/Ionicons';
import { useRef, useState, type ComponentRef } from 'react';
import {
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
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { errorCode } from '@/lib/api';
import { useStrings } from '@/lib/i18n';
import { useSession } from '@/lib/session';
import { colors, radius } from '@/lib/theme';

const SETTINGS_URL = 'https://retroachievements.org/settings';

export default function LoginScreen() {
  const { signIn } = useSession();
  const { login, errors } = useStrings();
  const [username, setUsername] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [error, setError] = useState<keyof typeof errors | null>(null);
  const [busy, setBusy] = useState(false);
  const keyInput = useRef<ComponentRef<typeof TextInput>>(null);

  const ready = username.trim() !== '' && apiKey.trim() !== '' && !busy;

  async function submit() {
    if (!ready) return;
    setBusy(true);
    setError(null);
    try {
      await signIn({ username: username.trim(), apiKey: apiKey.trim() });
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
                onSubmitEditing={() => keyInput.current?.focus()}
                returnKeyType="next"
                style={styles.input}
                submitBehavior="submit"
                value={username}
              />
            </View>
            <View style={styles.field}>
              <Text style={styles.label}>{login.apiKey}</Text>
              <View>
                <TextInput
                  ref={keyInput}
                  accessibilityLabel={login.apiKey}
                  autoCapitalize="none"
                  autoCorrect={false}
                  onChangeText={setApiKey}
                  onSubmitEditing={() => void submit()}
                  returnKeyType="go"
                  secureTextEntry={!showKey}
                  style={[styles.input, styles.keyInput]}
                  value={apiKey}
                />
                <Pressable
                  accessibilityLabel={showKey ? login.hideKey : login.showKey}
                  accessibilityRole="button"
                  onPress={() => setShowKey(!showKey)}
                  style={styles.reveal}
                >
                  <Ionicons
                    name={showKey ? 'eye-off-outline' : 'eye-outline'}
                    color={colors.muted}
                    size={22}
                  />
                </Pressable>
              </View>
              <Text style={styles.hint}>{login.hint}</Text>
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
            <Pressable
              accessibilityRole="link"
              onPress={() => void Linking.openURL(SETTINGS_URL)}
              style={styles.linkRow}
            >
              <Text style={styles.link}>{login.openSettings}</Text>
              <Ionicons name="open-outline" color={colors.secondary} size={18} />
            </Pressable>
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
  keyInput: { paddingRight: 56 },
  reveal: {
    position: 'absolute',
    right: 0,
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hint: { color: colors.muted, fontSize: 13, lineHeight: 18 },
  error: { color: colors.danger, fontSize: 14 },
  linkRow: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  link: { color: colors.secondary, fontSize: 16, fontWeight: '600' },
});
