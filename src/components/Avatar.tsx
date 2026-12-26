import { Image, StyleSheet, View } from 'react-native';

import { colors } from '@/lib/theme';

export function Avatar({ url, size }: { url?: string; size: number }) {
  const shape = { width: size, height: size, borderRadius: size / 4 };
  return url ? (
    <Image accessible={false} source={{ uri: url }} style={[styles.base, shape]} />
  ) : (
    <View style={[styles.base, shape]} />
  );
}

const styles = StyleSheet.create({ base: { backgroundColor: colors.highlight } });
