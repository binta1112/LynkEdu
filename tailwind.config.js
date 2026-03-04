/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Couleurs principales
        primary: {
          50: '#E8F4FD',
          100: '#D1E9FB',
          200: '#A3D3F7',
          300: '#75BDF3',
          400: '#47A7EF',
          500: '#4A9FF5', // primary-blue
          600: '#3B7FC4',
          700: '#2C5F93',
          800: '#1D3F62',
          900: '#0E1F31',
        },
        secondary: {
          50: '#E8F8FD',
          100: '#D1F1FB',
          200: '#A3E3F7',
          300: '#75D5F3',
          400: '#47C7EF',
          500: '#5CB8E6', // secondary-cyan
          600: '#4A93B8',
          700: '#376E8A',
          800: '#25495C',
          900: '#12242E',
        },
        accent: {
          coral: {
            50: '#FFF2F0',
            100: '#FFE5E1',
            200: '#FFCBC3',
            300: '#FFB1A5',
            400: '#FF9787',
            500: '#FF9A8B', // accent-coral
            600: '#CC7B6F',
            700: '#995C53',
            800: '#663D37',
            900: '#331F1B',
          },
          peach: {
            50: '#FFF5F2',
            100: '#FFEBE5',
            200: '#FFD7CB',
            300: '#FFC3B1',
            400: '#FFAF97',
            500: '#FFB199', // accent-peach
            600: '#CC8E7A',
            700: '#996A5B',
            800: '#66473C',
            900: '#33231E',
          },
          mint: {
            50: '#F0FBF7',
            100: '#E1F7EF',
            200: '#C3EFDF',
            300: '#A5E7CF',
            400: '#87DFBF',
            500: '#A8E6CF', // secondary-mint
            600: '#86B8A6',
            700: '#648A7D',
            800: '#425C54',
            900: '#212E2A',
          },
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
          800: '#1A2332', // primary-dark
          900: '#1A202C',
        },
        // Couleurs système
        success: {
          50: '#F0FBF7',
          500: '#38A169',
          600: '#2F855A',
        },
        warning: {
          50: '#FFFBEB',
          500: '#D69E2E',
          600: '#B7791F',
        },
        error: {
          50: '#FED7D7',
          500: '#E53E3E',
          600: '#C53030',
        },
        info: {
          50: '#E8F4FD',
          500: '#4A9FF5',
          600: '#3B7FC4',
        },
      },
      gradients: {
        'primary': 'linear-gradient(135deg, #4A9FF5 0%, #5CB8E6 100%)',
        'secondary': 'linear-gradient(135deg, #FF9A8B 0%, #FFB199 100%)',
        'hero': 'linear-gradient(135deg, rgba(74, 159, 245, 0.08) 0%, rgba(92, 184, 230, 0.08) 100%)',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['Poppins', 'Inter', 'ui-sans-serif', 'system-ui'],
      },
      fontSize: {
        'xs': '0.75rem',
        'sm': '0.875rem',
        'base': '1rem',
        'lg': '1.125rem',
        'xl': '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem',
        '5xl': '3rem',
        '6xl': '3.75rem',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xs': '0.125rem',
        'sm': '0.375rem',
        'md': '0.5rem',
        'lg': '0.75rem',
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
    },
  },
  plugins: [],
}