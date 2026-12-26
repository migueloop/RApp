// Colores tomados de los estilos de retroachievements.org
// https://github.com/RetroAchievements/RAWeb/blob/master/resources/css/theme.css
export const colors = {
  primary: '#2C97FA', // --text-color / --heading-color del tema por defecto
  secondary: '#CC9900', // --link-color del tema por defecto
  background: '#1A1A1A', // --bg-color
  surface: '#232323', // --box-bg-color
  sunken: '#161616', // --embed-color
  highlight: '#2A2A2A', // --embed-highlight-color
  heading: '#D2D2D2', // --heading-color del esquema oscuro
  text: '#C8C8C8', // --text-color del esquema oscuro
  // El --text-color-muted de la web (#4B4B4B) no se lee bien en un móvil: se usa su neutral-400.
  muted: '#A3A3A3',
  divider: '#5A5A5A', // --divider-color
  danger: '#F87171',
} as const;

export const radius = { card: 16, control: 12, badge: 8 } as const;
