import { createContext, use, useEffect, useState, type ReactNode } from 'react';

import { getProfile, type Profile } from './api';
import { readItem, removeItem, writeItem } from './storage';

const USERNAME_KEY = 'username';
// La primera versión guardaba aquí el usuario junto con su propia API key.
const OLD_CREDENTIALS_KEY = 'credentials';
const DAYS_KEY = 'days';
const LANGUAGE_KEY = 'language';

export type Language = 'en' | 'es';

export const DAY_OPTIONS = [7, 30, 365] as const;
const DEFAULT_DAYS = 30;

type Session = {
  loading: boolean;
  username: string | null;
  profile: Profile | null;
  days: number;
  language: Language;
  /** Comprueba con la API que el usuario existe y lo guarda. */
  chooseUser: (username: string) => Promise<void>;
  refreshProfile: () => Promise<void>;
  clearUser: () => Promise<void>;
  setDays: (days: number) => Promise<void>;
  setLanguage: (language: Language) => Promise<void>;
};

const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [days, setDaysState] = useState<number>(DEFAULT_DAYS);
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    async function restore() {
      try {
        const [savedUsername, savedDays, savedLanguage] = await Promise.all([
          readItem(USERNAME_KEY),
          readItem(DAYS_KEY),
          readItem(LANGUAGE_KEY),
        ]);
        if (savedLanguage === 'en' || savedLanguage === 'es') setLanguageState(savedLanguage);
        if (savedDays) setDaysState(Number(savedDays));
        if (savedUsername) {
          setUsername(savedUsername);
          // Sin conexión se entra igualmente: Inicio muestra el error y permite reintentar.
          getProfile(savedUsername).then(setProfile, () => {});
        }
      } catch {
        // Si no se pueden descifrar los datos guardados, se empieza sin usuario.
      } finally {
        setLoading(false);
      }
    }
    void restore();
    void removeItem(OLD_CREDENTIALS_KEY).catch(() => {});
  }, []);

  const session: Session = {
    loading,
    username,
    profile,
    days,
    language,
    async chooseUser(next) {
      const verified = await getProfile(next);
      await writeItem(USERNAME_KEY, next);
      setProfile(verified);
      setUsername(next);
    },
    async refreshProfile() {
      if (username) setProfile(await getProfile(username));
    },
    async clearUser() {
      await removeItem(USERNAME_KEY);
      setUsername(null);
      setProfile(null);
    },
    async setDays(next) {
      setDaysState(next);
      await writeItem(DAYS_KEY, String(next));
    },
    async setLanguage(next) {
      setLanguageState(next);
      await writeItem(LANGUAGE_KEY, next);
    },
  };

  return <SessionContext value={session}>{children}</SessionContext>;
}

export function useSession(): Session {
  const session = use(SessionContext);
  if (!session) throw new Error('useSession necesita un SessionProvider');
  return session;
}
