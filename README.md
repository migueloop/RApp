# RApp

App para Android y iPhone que muestra los logros de un usuario de [RetroAchievements](https://retroachievements.org/). Hecha con Expo y Expo Router.

## Arrancar

```bash
npm install
npx expo start
```

## Vistas

- **Login**: usuario y API key de RetroAchievements, comprobados con la API antes de guardarlos.
- **Inicio**: logros desbloqueados recientemente.
- **Perfil**: puntos, periodo de los logros y cierre de sesión.

## API key

Cada persona entra con su usuario y su API key. La clave se guarda cifrada en el dispositivo con `expo-secure-store`. No añadas ninguna clave al código ni al repositorio.

Los colores están en `src/lib/theme.ts`.
