import { createContext, use, useEffect, useState, type ReactNode } from 'react';

import type { Credentials } from './api';
import { readItem, removeItem, writeItem } from './storage';

const CREDENTIALS_KEY = 'credentials';
const DAYS_KEY = 'days';

export const DAY_OPTIONS = [7, 30, 365] as const;
const DEFAULT_DAYS = 30;

type Session = {
  loading: boolean;
  credentials: Credentials | null;
  days: number;
  signIn: (credentials: Credentials) => Promise<void>;
  signOut: () => Promise<void>;
  setDays: (days: number) => Promise<void>;
};

const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [credentials, setCredentials] = useState<Credentials | null>(null);
  const [days, setDaysState] = useState<number>(DEFAULT_DAYS);

  useEffect(() => {
    async function restore() {
      try {
        const [savedCredentials, savedDays] = await Promise.all([
          readItem(CREDENTIALS_KEY),
          readItem(DAYS_KEY),
        ]);
        if (savedCredentials) setCredentials(JSON.parse(savedCredentials) as Credentials);
        if (savedDays) setDaysState(Number(savedDays));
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
    days,
    async signIn(next) {
      await writeItem(CREDENTIALS_KEY, JSON.stringify(next));
      setCredentials(next);
    },
    async signOut() {
      await removeItem(CREDENTIALS_KEY);
      setCredentials(null);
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
