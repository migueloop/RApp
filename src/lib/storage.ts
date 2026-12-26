import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// SecureStore cifra los datos en Android e iOS y no existe en web.
// En web los datos solo viven en memoria, para no dejar la API key en el navegador.
const memory = new Map<string, string>();
const isWeb = Platform.OS === 'web';

export async function readItem(key: string): Promise<string | null> {
  return isWeb ? (memory.get(key) ?? null) : SecureStore.getItemAsync(key);
}

export async function writeItem(key: string, value: string): Promise<void> {
  if (isWeb) memory.set(key, value);
  else await SecureStore.setItemAsync(key, value);
}

export async function removeItem(key: string): Promise<void> {
  if (isWeb) memory.delete(key);
  else await SecureStore.deleteItemAsync(key);
}
