# RApp

App para Android y iPhone que muestra los logros de un usuario de [RetroAchievements](https://retroachievements.org/). Hecha con Expo y Expo Router.

## Arrancar

```bash
npm install
npx expo start
```

## Vistas

- **Inicio**: logros desbloqueados recientemente.
- **Perfil**: conexión de la cuenta, periodo de los logros y desconexión.

## API key

Cada persona escribe su usuario y su API key en Perfil. La clave se guarda cifrada en el dispositivo con `expo-secure-store`. No añadas ninguna clave al código ni al repositorio.

Los colores están en `src/lib/theme.ts`.
