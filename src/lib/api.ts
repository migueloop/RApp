// Todas las peticiones pasan por este archivo. Para usar un servidor propio u OAuth en lugar
// de la clave compartida solo hay que cambiar get().
const API_URL = 'https://retroachievements.org/API';
const MEDIA_URL = 'https://media.retroachievements.org';
const TIMEOUT_MS = 20_000;

// Clave única de la app, que Expo incluye al compilar desde .env.local (ver .env.example).
// Queda dentro del build y se puede extraer: tiene que ser la de una cuenta dedicada.
const API_KEY = process.env.EXPO_PUBLIC_RA_API_KEY;

export type Achievement = {
  id: number;
  title: string;
  description: string;
  points: number;
  hardcore: boolean;
  unlockedAt: Date;
  badgeUrl: string;
  gameId: number;
  gameTitle: string;
  consoleName: string;
};

export type Profile = {
  username: string;
  avatarUrl: string;
  points: number;
  softcorePoints: number;
  retroPoints: number;
  memberSince: Date;
  motto: string;
};

type RawAchievement = {
  Date: string;
  HardcoreMode: number;
  AchievementID: number;
  Title: string;
  Description: string;
  Points: number;
  BadgeURL: string;
  GameID: number;
  GameTitle: string;
  ConsoleName: string;
};

type RawProfile = {
  User: string;
  UserPic: string;
  TotalPoints: number;
  TotalSoftcorePoints: number;
  TotalTruePoints: number;
  MemberSince: string;
  Motto: string | null;
};

// La API devuelve las fechas en UTC con el formato "2023-12-27 16:04:50".
const parseUtc = (date: string) => new Date(`${date.replace(' ', 'T')}Z`);

export type ApiErrorCode = 'appKey' | 'userNotFound' | 'rateLimited' | 'server' | 'network';

export class ApiError extends Error {
  constructor(readonly code: ApiErrorCode) {
    super(code);
  }
}

/** Código del error, que cada pantalla traduce al idioma elegido. */
export const errorCode = (error: unknown): ApiErrorCode | 'unknown' =>
  error instanceof ApiError ? error.code : 'unknown';

// La API exige la clave en la URL (parámetro "y"): no registrar nunca la URL ni el error original.
async function get<T>(endpoint: string, params: Record<string, string>): Promise<T> {
  if (!API_KEY) throw new ApiError('appKey');
  const query = Object.entries({ ...params, y: API_KEY })
    .map(([name, value]) => `${name}=${encodeURIComponent(value)}`)
    .join('&');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(`${API_URL}/${endpoint}.php?${query}`, {
      signal: controller.signal,
    });
    if (response.status === 401) throw new ApiError('appKey');
    if (response.status === 404) throw new ApiError('userNotFound');
    if (response.status === 429) throw new ApiError('rateLimited');
    if (!response.ok) throw new ApiError('server');
    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError('network');
  } finally {
    clearTimeout(timer);
  }
}

export async function getRecentAchievements(
  username: string,
  days: number,
): Promise<Achievement[]> {
  const raw = await get<RawAchievement[]>('API_GetUserRecentAchievements', {
    u: username,
    m: String(days * 24 * 60),
  });
  return raw
    .map((item) => ({
      id: item.AchievementID,
      title: item.Title,
      description: item.Description,
      points: item.Points,
      hardcore: Boolean(item.HardcoreMode),
      unlockedAt: parseUtc(item.Date),
      badgeUrl: MEDIA_URL + item.BadgeURL,
      gameId: item.GameID,
      gameTitle: item.GameTitle,
      consoleName: item.ConsoleName,
    }))
    .sort((a, b) => b.unlockedAt.getTime() - a.unlockedAt.getTime());
}

export async function getProfile(username: string): Promise<Profile> {
  const raw = await get<RawProfile>('API_GetUserProfile', { u: username });
  return {
    username: raw.User,
    avatarUrl: MEDIA_URL + raw.UserPic,
    points: raw.TotalPoints,
    softcorePoints: raw.TotalSoftcorePoints,
    retroPoints: raw.TotalTruePoints,
    memberSince: parseUtc(raw.MemberSince),
    motto: raw.Motto ?? '',
  };
}
