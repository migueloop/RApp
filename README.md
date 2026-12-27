# RApp

App para Android y iPhone que muestra los logros de un usuario de [RetroAchievements](https://retroachievements.org/). Hecha con Expo y Expo Router.

## Arrancar

```bash
npm install
npx expo start
```

## Vistas

- **Bienvenida**: usuario de RetroAchievements, comprobado con la API antes de guardarlo.
- **Inicio**: logros desbloqueados recientemente.
- **Perfil**: puntos, periodo de los logros, idioma y cambio de usuario.

La app está en inglés por defecto y también en español. Los textos están en `src/lib/i18n.ts`.

## API key

Cada persona escribe solo su usuario. La app usa una única web API key, la de una cuenta dedicada:

1. Copia `.env.example` como `.env.local`, que git ignora.
2. Pega la clave en `EXPO_PUBLIC_RA_API_KEY`.
3. Reinicia `npx expo start`, o vuelve a compilar.

Para cambiar la clave, repite los pasos 2 y 3. Las apps ya instaladas siguen con la clave anterior hasta que se actualizan.

EAS Build no recibe `.env.local`: crea allí la misma variable de entorno.

La clave queda dentro del build y cualquiera puede extraerla. Las llamadas a la API están solo en `src/lib/api.ts`, para poder pasar más adelante a un servidor o a OAuth.

Los colores están en `src/lib/theme.ts`.
