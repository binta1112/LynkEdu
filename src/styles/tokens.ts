// Design tokens basés sur la maquette LynkEdu
export const colors = {
  // Couleurs principales
  primary: {
    blue: '#4A9FF5',
    dark: '#1A2332',
    light: '#E8F4FD',
  },
  
  // Couleurs secondaires
  secondary: {
    cyan: '#5CB8E6',
    mint: '#A8E6CF',
  },
  
  // Couleurs accent
  accent: {
    coral: '#FF9A8B',
    peach: '#FFB199',
  },
  
  // Couleurs neutres
  neutral: {
    50: '#F8FAFB',
    100: '#F0F4F8',
    200: '#E2E8F0',
    300: '#CBD5E0',
    400: '#A0AEC0',
    500: '#718096',
    600: '#4A5568',
    700: '#2D3748',
    800: '#1A2332',
    900: '#1A202C',
  },
  
  // Couleurs de statut
  status: {
    success: '#38A169',
    warning: '#D69E2E',
    error: '#E53E3E',
    info: '#4A9FF5',
  },
} as const;

// Gradients
export const gradients = {
  primary: 'linear-gradient(135deg, #4A9FF5 0%, #5CB8E6 100%)',
  secondary: 'linear-gradient(135deg, #FF9A8B 0%, #FFB199 100%)',
  hero: 'linear-gradient(135deg, rgba(74, 159, 245, 0.08) 0%, rgba(92, 184, 230, 0.08) 100%)',
} as const;

// Ombres avec couleurs personnalisées
export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
  primary: '0 10px 15px -3px rgba(74, 159, 245, 0.1), 0 4px 6px -2px rgba(74, 159, 245, 0.05)',
  secondary: '0 10px 15px -3px rgba(92, 184, 230, 0.1), 0 4px 6px -2px rgba(92, 184, 230, 0.05)',
} as const;

// Typography
export const typography = {
  fontFamily: {
    sans: ['Inter', 'ui-sans-serif', 'system-ui'],
    display: ['Poppins', 'Inter', 'ui-sans-serif', 'system-ui'],
  },
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
    '6xl': '3.75rem',
  },
  fontWeight: {
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
} as const;

// Breakpoints responsive
export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

// Spacing
export const spacing = {
  px: '1px',
  0: '0',
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
  24: '6rem',
  32: '8rem',
  40: '10rem',
  48: '12rem',
  56: '14rem',
  64: '16rem',
} as const;

// Border radius
export const borderRadius = {
  none: '0',
  sm: '0.125rem',
  md: '0.375rem',
  lg: '0.5rem',
  xl: '0.75rem',
  '2xl': '1rem',
  '3xl': '1.5rem',
  full: '9999px',
} as const;

export default {
  colors,
  gradients,
  shadows,
  typography,
  breakpoints,
  spacing,
  borderRadius,
};