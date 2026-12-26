import type { ApiErrorCode } from './api';
import { useSession } from './session';

const en = {
  locale: 'en-US',
  tabs: { home: 'Home', profile: 'Profile' },
  login: {
    title: 'Sign in',
    intro: 'Use your RetroAchievements account.',
    username: 'Username',
    apiKey: 'API key',
    showKey: 'Show key',
    hideKey: 'Hide key',
    hint: 'This is not your password. Find it in your settings on the website, under “Keys”.',
    submit: 'Sign in',
    checking: 'Checking…',
    openSettings: 'Open my settings on the website',
  },
  home: {
    period: (days: number) => `Achievements from the last ${days} days`,
    achievements: 'Achievements',
    points: 'Points earned',
    games: 'Games',
    empty: 'No achievements in this period. You can extend it in Profile.',
    today: 'Today',
    yesterday: 'Yesterday',
    pointsShort: (points: number) => `${points} pts`,
    retry: 'Try again',
    loading: 'Loading…',
  },
  profile: {
    memberSince: (year: number) => `Member since ${year}`,
    periodHeading: 'Achievements shown in Home',
    days: (days: number) => `${days} days`,
    language: 'Language',
    account: 'Account',
    viewOnWeb: 'View my profile on the website',
    signOut: 'Sign out',
  },
  errors: {
    invalidKey: 'The API key is not valid.',
    userNotFound: 'That user does not exist.',
    rateLimited: 'Too many requests. Wait a moment and try again.',
    server: 'RetroAchievements returned an error. Try again later.',
    network: 'Could not connect to RetroAchievements.',
    unknown: 'Something went wrong. Try again.',
  } satisfies Record<ApiErrorCode | 'unknown', string>,
};

export type Strings = typeof en;

const es: Strings = {
  locale: 'es-ES',
  tabs: { home: 'Inicio', profile: 'Perfil' },
  login: {
    title: 'Inicia sesión',
    intro: 'Entra con tu cuenta de RetroAchievements.',
    username: 'Usuario',
    apiKey: 'API key',
    showKey: 'Mostrar la clave',
    hideKey: 'Ocultar la clave',
    hint: 'No es tu contraseña. La encuentras en los ajustes de la web, en «Keys».',
    submit: 'Entrar',
    checking: 'Comprobando…',
    openSettings: 'Abrir mis ajustes en la web',
  },
  home: {
    period: (days) => `Logros de los últimos ${days} días`,
    achievements: 'Logros',
    points: 'Puntos ganados',
    games: 'Juegos',
    empty: 'No hay logros en este periodo. Puedes ampliarlo en Perfil.',
    today: 'Hoy',
    yesterday: 'Ayer',
    pointsShort: (points) => `${points} pts`,
    retry: 'Reintentar',
    loading: 'Cargando…',
  },
  profile: {
    memberSince: (year) => `Miembro desde ${year}`,
    periodHeading: 'Logros que se muestran en Inicio',
    days: (days) => `${days} días`,
    language: 'Idioma',
    account: 'Cuenta',
    viewOnWeb: 'Ver mi perfil en la web',
    signOut: 'Cerrar sesión',
  },
  errors: {
    invalidKey: 'La API key no es válida.',
    userNotFound: 'No existe ese usuario.',
    rateLimited: 'Demasiadas peticiones. Espera un momento y vuelve a intentarlo.',
    server: 'RetroAchievements ha respondido con un error. Vuelve a intentarlo más tarde.',
    network: 'No se ha podido conectar con RetroAchievements.',
    unknown: 'Algo ha fallado. Vuelve a intentarlo.',
  },
};

const strings = { en, es };

/** Textos en el idioma elegido en Perfil. */
export function useStrings(): Strings {
  return strings[useSession().language];
}
