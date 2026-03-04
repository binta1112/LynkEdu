// Configuration générale de l'application
export const APP_CONFIG = {
  APP_NAME: 'LynkEdu',
  APP_VERSION: '1.0.0',
  COMPANY_NAME: 'LynkEdu Platform',
  
  // Thème
  THEME: {
    DEFAULT: 'light',
    STORAGE_KEY: 'lynkedu-theme',
  },
  
  // Pagination
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 10,
    MAX_PAGE_SIZE: 100,
  },
  
  // Formats
  DATE_FORMAT: 'DD/MM/YYYY',
  DATE_TIME_FORMAT: 'DD/MM/YYYY HH:mm',
  
  // Langues supportées
  LANGUAGES: {
    FR: 'fr',
    EN: 'en',
  },
  
  // Local Storage Keys
  STORAGE_KEYS: {
    AUTH_TOKEN: 'lynkedu-auth-token',
    USER: 'lynkedu-user',
    PREFERENCES: 'lynkedu-preferences',
  },
  
  // Validation
  VALIDATION: {
    MIN_PASSWORD_LENGTH: 8,
    MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
    ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  },
} as const;