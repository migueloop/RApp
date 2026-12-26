import { createContext, use, useEffect, useState, type ReactNode } from 'react';

import { getProfile, type Credentials, type Profile } from './api';
import { readItem, removeItem, writeItem } from './storage';

const CREDENTIALS_KEY = 'credentials';
const DAYS_KEY = 'days';

export const DAY_OPTIONS = [7, 30, 365] as const;
const DEFAULT_DAYS = 30;

type Session = {
  loading: boolean;
  credentials: Credentials | null;
  profile: Profile | null;
  days: number;
  /** Comprueba los datos con la API y, si son válidos, los guarda. */
  signIn: (credentials: Credentials) => Promise<void>;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
  setDays: (days: number) => Promise<void>;
};

const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [credentials, setCredentials] = useState<Credentials | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [days, setDaysState] = useState<number>(DEFAULT_DAYS);

  useEffect(() => {
    async function restore() {
      try {
        const [savedCredentials, savedDays] = await Promise.all([
          readItem(CREDENTIALS_KEY),
          readItem(DAYS_KEY),
        ]);
        if (savedDays) setDaysState(Number(savedDays));
        if (savedCredentials) {
          const saved = JSON.parse(savedCredentials) as Credentials;
          setCredentials(saved);
          // Sin conexión se entra igualmente: Inicio muestra el error y permite reintentar.
          getProfile(saved).then(setProfile, () => {});
        }
      } catch {
        // Si no se pueden descifrar los datos guardados, se empieza sin sesión.
      } finally {
        setLoading(false);
      }
    }
    void restore();
  }, []);

  const session: Session = {
    loading,
    credentials,
    profile,
    days,
    async signIn(next) {
      const verified = await getProfile(next);
      await writeItem(CREDENTIALS_KEY, JSON.stringify(next));
      setProfile(verified);
      setCredentials(next);
    },
    async refreshProfile() {
      if (credentials) setProfile(await getProfile(credentials));
    },
    async signOut() {
      await removeItem(CREDENTIALS_KEY);
      setCredentials(null);
      setProfile(null);
    },
    async setDays(next) {
      setDaysState(next);
      await writeItem(DAYS_KEY, String(next));
    },
  };

  return <SessionContext value={session}>{children}</SessionContext>;
}

export function useSession(): Session {
  const session = use(SessionContext);
  if (!session) throw new Error('useSession necesita un SessionProvider');
  return session;
}
