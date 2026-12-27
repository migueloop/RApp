import type { ApiErrorCode } from './api';
import { useSession } from './session';

const en = {
  locale: 'en-US',
  tabs: { home: 'Home', profile: 'Profile' },
  login: {
    title: 'Welcome',
    intro: 'Enter your RetroAchievements username to see your achievements.',
    username: 'Username',
    submit: 'Continue',
    checking: 'Checking…',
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
    switchUser: 'Switch user',
  },
  errors: {
    appKey: 'The app cannot access RetroAchievements: its API key is missing or not valid.',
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
    title: 'Te damos la bienvenida',
    intro: 'Escribe tu usuario de RetroAchievements para ver tus logros.',
    username: 'Usuario',
    submit: 'Continuar',
    checking: 'Comprobando…',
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
    switchUser: 'Cambiar de usuario',
  },
  errors: {
    appKey: 'La app no puede acceder a RetroAchievements: falta su API key o no es válida.',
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
