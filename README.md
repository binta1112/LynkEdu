# 🎓 LynkEdu Frontend

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0.0--alpha.34-blue.svg)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.4.8-yellow.svg)](https://vitejs.dev/)

Frontend moderne React + TypeScript + Tailwind CSS pour la plateforme éducative LynkEdu.

LynkEdu est une plateforme collaborative qui connecte mentors et apprenants pour faciliter l'apprentissage et le partage de connaissances.

## 📋 Table des matières

- [🚀 Démarrage rapide](#-démarrage-rapide)
- [🏗️ Architecture](#️-architecture)
- [🛠️ Technologies](#️-technologies)
- [🎨 Design System](#-design-system)
- [🚦 Navigation (React Router)](#-navigation-react-router)
- [📜 Scripts disponibles](#-scripts-disponibles)
- [📖 Conventions d'équipe](#-conventions-déquipe)
- [🚀 Déploiement](#-déploiement)
- [🤝 Contribution](#-contribution)

## 🚀 Démarrage rapide

### Prérequis

- Node.js (version 18+)
- npm ou yarn ou pnpm

### Installation

```bash
# Cloner le repository
git clone <repository-url>
cd LynkEdu-frontend

# Installer les dépendances
npm install
```

### Démarrage en développement

```bash
# Lancer le serveur de développement
npm run dev

# L'application sera disponible sur http://localhost:5173
```

### Build pour la production

```bash
# Créer la version de production
npm run build

# Prévisualiser la version de production
npm run preview
```

## 🏗️ Architecture

### Structure des dossiers

```
src/
├── components/           # Composants réutilisables
│   ├── ui/              # Composants atomiques (Button, Input, etc.)
│   ├── common/          # Composants moléculaires
│   ├── layout/          # Composants d'organisation (Header, Sidebar)
│   └── demo/            # Composants de démonstration
├── features/            # Fonctionnalités métier
│   ├── auth/            # Authentification
│   ├── profile/         # Gestion des profils
│   └── marketplace/     # Marketplace des services
├── pages/               # Pages de l'application
├── hooks/               # Hooks personnalisés
├── types/               # Types TypeScript
├── utils/               # Utilitaires
├── config/              # Configuration
├── styles/              # Styles globaux et tokens
└── lib/                 # Bibliothèques externes
```

### Principes architecturaux

- **Feature-driven development** : Organisation par fonctionnalités métier
- **Atomic Design** : Hiérarchie des composants (atomique → moléculaire → organisme)
- **Separation of concerns** : Séparation claire des responsabilités
- **TypeScript first** : Typage strict pour la maintenabilité

## 🛠️ Technologies

### Core
- **React 18** - Bibliothèque UI avec Concurrent Features
- **TypeScript 5.6** - JavaScript typé pour la robustesse
- **Vite 5.4** - Build tool ultra-rapide

### Styling
- **Tailwind CSS 4.0** - Framework CSS utility-first
- **PostCSS** - Traitement CSS avancé
- **Google Fonts** - Polices Inter et Poppins

### Routing & State
- **React Router DOM 6** - Navigation côté client
- **Zustand** - State management léger

### Outils de développement
- **ESLint** - Linting du code
- **Prettier** - Formatage automatique
- **TypeScript Compiler** - Compilation et vérification

### Configuration
- **Path Aliases** : `@/` pour les imports propres
- **CSS Variables** : Thème personnalisable
- **Design Tokens** : Système de design cohérent

## 🎨 Design System

### Palette de couleurs (basée sur les maquettes)

Notre palette de couleurs est extraite des maquettes fournies et optimisée pour l'accessibilité :

#### Couleurs principales
- **Primary Blue** (`#4A9FF5`) - Couleur principale de la marque
- **Primary Dark** (`#1A2332`) - Couleur sombre pour les textes
- **Primary Light** (`#E8F4FD`) - Couleur claire pour les arrière-plans

#### Couleurs secondaires
- **Secondary Cyan** (`#5CB8E6`) - Accent complémentaire
- **Secondary Mint** (`#A8E6CF`) - Accent doux

#### Couleurs accent
- **Accent Coral** (`#FF9A8B`) - Pour les éléments d'attention
- **Accent Peach** (`#FFB199`) - Variante douce de l'accent

#### Gradients
- **Gradient Principal** : `linear-gradient(135deg, #4A9FF5 0%, #5CB8E6 100%)`
- **Gradient Secondaire** : `linear-gradient(135deg, #FF9A8B 0%, #FFB199 100%)`
- **Gradient Hero** : `linear-gradient(135deg, rgba(74, 159, 245, 0.08) 0%, rgba(92, 184, 230, 0.08) 100%)`

### Typography
- **Police principale** : Inter (sans-serif) - Importée depuis Google Fonts
- **Police display** : Poppins (pour les titres) - Importée depuis Google Fonts

### Utilisation des couleurs

#### En CSS (Variables CSS disponibles)
```css
:root {
  --primary-blue: #4A9FF5;
  --primary-dark: #1A2332;
  --gradient-primary: linear-gradient(135deg, #4A9FF5 0%, #5CB8E6 100%);
  /* Voir src/index.css pour la liste complète */
}

/* Classes utilitaires */
.gradient-primary { background: var(--gradient-primary); }
.text-gradient-primary { /* Texte avec gradient */ }
.shadow-primary { /* Ombre avec couleur primaire */ }
```

#### Avec Tailwind (Classes personnalisées configurées)
```tsx
<div className="bg-primary-500 text-white">
<div className="text-primary-500">
<div className="border-primary-500">
<div className="shadow-primary">
```

#### Avec les tokens TypeScript
```tsx
import { colors, gradients } from '@/styles/tokens';

const styles = {
  backgroundColor: colors.primary.blue,
  background: gradients.primary,
};
```

Pour voir la démo, lancez `npm run dev` et ouvrez l'application.

## 🚦 Navigation (React Router)

### Installation et Configuration

React Router DOM est installé et configuré pour gérer la navigation dans l'application.

**Dépendances installées :**
```json
{
  "dependencies": {
    "react-router-dom": "^6.x.x"
  },
  "devDependencies": {
    "@types/react-router-dom": "^5.x.x"
  }
}
```

### Structure des Routes

L'application est configurée avec les routes suivantes :

```tsx
// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Routes>
        {/* Page d'accueil */}
        <Route path="/" element={<HomePage />} />

        {/* Pages principales */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />

        {/* Pages d'authentification */}
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/register" element={<RegisterPage />} />

        {/* Demo des couleurs (à supprimer en production) */}
        <Route path="/demo/colors" element={<ColorDemo />} />

        {/* Page 404 - doit être en dernier */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}
```

### Exempe Routes Disponibles pour la Demo

| Route | Page | Description |
|-------|------|-------------|
| `/` | HomePage | Page d'accueil avec présentation |
| `/about` | AboutPage | À propos de LynkEdu |
| `/dashboard` | DashboardPage | Tableau de bord utilisateur |
| `/auth/login` | LoginPage | Connexion |
| `/auth/register` | RegisterPage | Inscription |
| `/demo/colors` | ColorDemo | Démonstration des couleurs |
| `/*` | NotFoundPage | Page 404 |

### Utilisation dans les Composants

#### Navigation avec Link
```tsx
import { Link } from 'react-router-dom';

// Navigation simple
<Link to="/dashboard">Aller au Dashboard</Link>

// Navigation avec styles
<Link
  to="/auth/login"
  className="px-4 py-2 bg-primary-500 text-white rounded-lg"
>
  Se connecter
</Link>
```

#### Navigation programmatique
```tsx
import { useNavigate } from 'react-router-dom';

function MonComposant() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // Logique de connexion...
    navigate('/dashboard');
  };

  return (
    <button onClick={handleLogin}>
      Se connecter
    </button>
  );
}
```

#### Récupération des paramètres d'URL
```tsx
import { useParams } from 'react-router-dom';

function UserProfile() {
  const { userId } = useParams<{ userId: string }>();

  return <div>Profil de l'utilisateur {userId}</div>;
}

// Route correspondante
<Route path="/user/:userId" element={<UserProfile />} />
```

#### Routes protégées (exemple futur)
```tsx
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = false; // Logique d'authentification

  return isAuthenticated ? children : <Navigate to="/auth/login" />;
}

// Utilisation
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <DashboardPage />
    </ProtectedRoute>
  }
/>
```

### Hooks React Router Utiles

```tsx
import {
  useNavigate,
  useLocation,
  useParams,
  useSearchParams
} from 'react-router-dom';

function MonComposant() {
  // Navigation programmatique
  const navigate = useNavigate();

  // Informations sur la route actuelle
  const location = useLocation();

  // Paramètres d'URL (/user/:id)
  const { id } = useParams();

  // Query parameters (?page=1&limit=10)
  const [searchParams, setSearchParams] = useSearchParams();

  const page = searchParams.get('page');

  return (
    <div>
      <p>Route actuelle: {location.pathname}</p>
      <button onClick={() => navigate('/dashboard')}>
        Aller au Dashboard
      </button>
    </div>
  );
}
```

## 🚦 React Router - Navigation

### Installation et Configuration

React Router DOM est installé et configuré pour gérer la navigation dans l'application.

**Dépendances installées :**
```json
{
  "dependencies": {
    "react-router-dom": "^6.x.x"
  },
  "devDependencies": {
    "@types/react-router-dom": "^5.x.x"
  }
}
```

### Structure des Routes

L'application est configurée avec les routes suivantes :

```tsx
// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Routes>
        {/* Page d'accueil */}
        <Route path="/" element={<HomePage />} />
        
        {/* Pages principales */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        
        {/* Pages d'authentification */}
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/register" element={<RegisterPage />} />
        
        {/* Demo des couleurs (à supprimer en production) */}
        <Route path="/demo/colors" element={<ColorDemo />} />
        
        {/* Page 404 - doit être en dernier */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}
```

### Routes Disponibles

| Route | Page | Description |
|-------|------|-------------|
| `/` | HomePage | Page d'accueil avec présentation |
| `/about` | AboutPage | À propos de LynkEdu |
| `/dashboard` | DashboardPage | Tableau de bord utilisateur |
| `/auth/login` | LoginPage | Connexion |
| `/auth/register` | RegisterPage | Inscription |
| `/demo/colors` | ColorDemo | Démonstration des couleurs |
| `/*` | NotFoundPage | Page 404 |

### Utilisation dans les Composants

#### Navigation avec Link
```tsx
import { Link } from 'react-router-dom';

// Navigation simple
<Link to="/dashboard">Aller au Dashboard</Link>

// Navigation avec styles
<Link 
  to="/auth/login" 
  className="px-4 py-2 bg-primary-500 text-white rounded-lg"
>
  Se connecter
</Link>
```

#### Navigation programmatique
```tsx
import { useNavigate } from 'react-router-dom';

function MonComposant() {
  const navigate = useNavigate();
  
  const handleLogin = () => {
    // Logique de connexion...
    navigate('/dashboard');
  };
  
  return (
    <button onClick={handleLogin}>
      Se connecter
    </button>
  );
}
```

#### Récupération des paramètres d'URL
```tsx
import { useParams } from 'react-router-dom';

function UserProfile() {
  const { userId } = useParams<{ userId: string }>();
  
  return <div>Profil de l'utilisateur {userId}</div>;
}

// Route correspondante
<Route path="/user/:userId" element={<UserProfile />} />
```

#### Routes protégées (exemple futur)
```tsx
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = false; // Logique d'authentification
  
  return isAuthenticated ? children : <Navigate to="/auth/login" />;
}

// Utilisation
<Route 
  path="/dashboard" 
  element={
    <ProtectedRoute>
      <DashboardPage />
    </ProtectedRoute>
  } 
/>
```

#### Routes imbriquées (exemple futur)
```tsx
// Pour des layouts avec Outlet
import { Outlet } from 'react-router-dom';

function AuthLayout() {
  return (
    <div className="auth-layout">
      <header>Header Auth</header>
      <main>
        <Outlet /> {/* Les routes enfants s'affichent ici */}
      </main>
    </div>
  );
}

// Configuration des routes imbriquées
<Route path="/auth" element={<AuthLayout />}>
  <Route path="login" element={<LoginPage />} />
  <Route path="register" element={<RegisterPage />} />
  <Route path="forgot-password" element={<ForgotPasswordPage />} />
</Route>
```

### Hooks React Router Utiles

```tsx
import {
  useNavigate,
  useLocation,
  useParams,
  useSearchParams
} from 'react-router-dom';

function MonComposant() {
  // Navigation programmatique
  const navigate = useNavigate();

  // Informations sur la route actuelle
  const location = useLocation();

  // Paramètres d'URL (/user/:id)
  const { id } = useParams();

  // Query parameters (?page=1&limit=10)
  const [searchParams, setSearchParams] = useSearchParams();

  const page = searchParams.get('page');

  return (
    <div>
      <p>Route actuelle: {location.pathname}</p>
      <button onClick={() => navigate('/dashboard')}>
        Aller au Dashboard
      </button>
    </div>
  );
}
```

## 📜 Scripts disponibles

### Commandes principales

```bash
# Démarrage du serveur de développement
npm run dev

# Build pour la production
npm run build

# Prévisualisation du build de production
npm run preview

# Linting du code
npm run lint

# Correction automatique du linting
npm run lint:fix

# Vérification des types TypeScript
npm run type-check
```

### Scripts détaillés

| Script | Description |
|--------|-------------|
| `dev` | Lance Vite en mode développement avec HMR |
| `build` | Crée la version optimisée pour la production |
| `preview` | Sert la version de production localement |
| `lint` | Vérifie la qualité du code avec ESLint |
| `lint:fix` | Corrige automatiquement les erreurs de linting |
| `type-check` | Vérifie les types TypeScript |

### Environnements

- **Développement** : `npm run dev` - Serveur local avec hot reload
- **Production** : `npm run build` - Build optimisé pour le déploiement
- **Prévisualisation** : `npm run preview` - Test du build de production

## 📖 Conventions d'équipe

### 🏷️ Nommage des fichiers

- **Composants** : `PascalCase.tsx` (ex: `UserProfile.tsx`)
- **Hooks** : `camelCase.ts` avec préfixe `use` (ex: `useAuth.ts`)
- **Types** : `camelCase.ts` (ex: `userTypes.ts`)
- **Utilitaires** : `camelCase.ts` (ex: `formatDate.ts`)
- **Pages** : `PascalCase.tsx` avec suffixe `Page` (ex: `DashboardPage.tsx`)

### 📝 Structure des composants

```typescript
// 1. Imports externes
import React from 'react';
import { useState } from 'react';

// 2. Imports internes (API, types, utils)
import { API_ENDPOINTS } from '@/config/api.config';
import type { User } from '@/types';

// 3. Imports de composants
import { Button } from '@/components/ui/Button';

// 4. Interface des props
interface UserCardProps {
  user: User;
  onEdit: (userId: string) => void;
}

// 5. Composant avec export par défaut
export const UserCard: React.FC<UserCardProps> = ({ user, onEdit }) => {
  // Hooks en premier
  const [isEditing, setIsEditing] = useState(false);

  // Handlers
  const handleEdit = () => {
    onEdit(user.id);
    setIsEditing(true);
  };

  // Render
  return (
    <div className="card">
      <h3>{user.firstName} {user.lastName}</h3>
      <Button onClick={handleEdit}>Modifier</Button>
    </div>
  );
};
```

### 🔄 Gestion des erreurs

```typescript
// Pattern de gestion d'erreur
const { data, loading, error } = useFetch<User[]>('/api/users');

if (loading) return <LoadingSpinner />;
if (error) return <ErrorMessage message={error} />;
if (!data) return <EmptyState message="Aucun utilisateur trouvé" />;

return <UserList users={data} />;
```

### 📱 Responsive Design

Utilisez les breakpoints Tailwind :
- `sm:` - 640px+
- `md:` - 768px+
- `lg:` - 1024px+
- `xl:` - 1280px+

```typescript
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
```

### 🎨 Guide des composants

#### Hiérarchie des composants

1. **Atomic** (`/components/ui/`) : Button, Input, Card...
2. **Molecular** (`/components/common/`) : SearchBar, Pagination...
3. **Organism** (`/components/layout/`) : Header, Sidebar...
4. **Templates** (`/pages/`) : Pages complètes
5. **Features** (`/features/`) : Fonctionnalités métier

#### Props et TypeScript

```typescript
// Utilisez des interfaces pour les props
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  onClick?: () => void;
}

// Props optionnelles avec valeurs par défaut
export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  disabled = false,
  onClick
}) => {
  // ...
};
```

### 🔄 Gestion d'état

#### Store Zustand

```typescript
// Pattern de store par feature
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));
```

#### État local vs global

- **Local** : État spécifique à un composant (formulaires, toggles)
- **Global** : État partagé (authentification, thème, notifications)

### 🌐 API et Types

#### Appels API standardisés

```typescript
// Pattern d'appel API
export const userApi = {
  getUsers: (): Promise<ApiResponse<User[]>> =>
    apiClient.get(API_ENDPOINTS.USERS.LIST),

  getUserById: (id: string): Promise<ApiResponse<User>> =>
    apiClient.get(API_ENDPOINTS.USERS.PROFILE(id)),
};
```

## 🚀 Déploiement

### Build de production

```bash
# Créer le build optimisé
npm run build

# Le build sera dans le dossier `dist/`
```

### Déploiement sur Vercel

1. Connectez votre repository GitHub à Vercel
2. Configurez le build command : `npm run build`
3. Configurez le output directory : `dist`
4. Déployez !

### Déploiement sur Netlify

1. Connectez votre repository GitHub à Netlify
2. Configurez le build command : `npm run build`
3. Configurez le publish directory : `dist`
4. Déployez !

### Variables d'environnement

Créez un fichier `.env.local` pour les variables d'environnement :

```env
VITE_API_URL=https://api.lynkedu.com
VITE_APP_ENV=production
```

## 🤝 Contribution

### Processus de contribution

1. **Fork** le projet
2. **Clone** votre fork : `git clone https://github.com/votre-username/LynkEdu-frontend.git`
3. **Créez** une branche : `git checkout -b feature/nouvelle-fonctionnalite`
4. **Commitez** vos changements : `git commit -m 'Ajout de la nouvelle fonctionnalité'`
5. **Pushez** vers votre fork : `git push origin feature/nouvelle-fonctionnalite`
6. **Créez** une Pull Request

### Standards de code

- Respectez les **conventions d'équipe** définies ci-dessus
- Utilisez **TypeScript** pour tout nouveau code
- Écrivez des **tests** pour les nouvelles fonctionnalités
- Respectez les **commits conventionnels**

### Commits conventionnels

```
feat: ajout d'une nouvelle fonctionnalité
fix: correction d'un bug
docs: mise à jour de la documentation
style: changements de style (pas de logique)
refactor: refactorisation du code
test: ajout ou modification de tests
chore: tâches de maintenance
```

---

**🎉 Prêt à développer ? Lancez `npm run dev` et commencez à coder !**

*Ce projet est maintenu par l'équipe LynkEdu. Pour toute question, contactez l'équipe de développement.*

## 🏗️ Architecture du projet

Ce projet suit une architecture **Feature-Driven** avec une séparation claire des responsabilités :

- **Components** : Composants UI réutilisables
- **Features** : Organisation par domaine métier (auth, profile, courses...)
- **Hooks** : Logique métier réutilisable
- **Store** : Gestion d'état global
- **API** : Centralisation des appels backend

## 📁 Structure des dossiers

```
LynkEdu-frontend/
│── public/                  # 📄 Fichiers statiques (favicon, logo, manifest)
│
│── src/
│   ├── api/                 # 🔌 Centralisation des appels API
│   │   ├── types/           # 📝 Interfaces DTO requêtes/réponses
│   │   └── index.ts         # 📤 Exports centralisés
│   │
│   ├── assets/              # 🎨 Images, icônes, polices
│   │
│   ├── components/          # 🧩 Composants UI réutilisables
│   │   ├── ui/              # 🔘 Boutons, Inputs, Modal, Card...
│   │   ├── layout/          # 🏗️ Layout global (Header, Sidebar, Footer)
│   │   └── common/          # ⚙️ Loader, ErrorBoundary, etc.
│   │
│   ├── config/              # ⚙️ Configuration globale
│   │   ├── api.config.ts    # 🌐 URL API, timeout, headers
│   │   └── app.config.ts    # 🎛️ Paramètres app (theme, langues...)
│   │
│   ├── features/            # 🎯 Découpage par domaine métier
│   │   ├── auth/            # 🔐 Feature Authentification
│   │   │   ├── components/  # 📋 Formulaires, UI spécifiques
│   │   │   ├── hooks/       # 🪝 Hooks liés à Auth
│   │   │   └── pages/       # 📄 Pages Auth (Login, Register)
│   │   ├── profile/         # 👤 Feature Profil utilisateur
│   │   └── courses/         # 📚 Feature Gestion des cours
│   │
│   ├── hooks/               # 🪝 Hooks custom génériques
│   ├── pages/               # 📄 Pages principales (Dashboard, Home...)
│   ├── routes/              # 🛣️ Configuration React Router
│   ├── store/               # 🗄️ Gestion d'état global (Zustand)
│   ├── styles/              # 🎨 Styles globaux (Tailwind)
│   ├── types/               # 📝 Types TS globaux (User, ApiResponse...)
│   └── utils/               # 🛠️ Fonctions utilitaires
│
│   ├── App.tsx              # 🏠 Composant racine
│   ├── main.tsx             # 🚀 Point d'entrée (ReactDOM)
│   └── index.css            # 🎨 Import Tailwind
│
├── tailwind.config.js       # 🎨 Config Tailwind
├── postcss.config.js        # 🔧 Config PostCSS
├── tsconfig.json            # 📝 Config TypeScript
├── vite.config.ts           # ⚡ Config Vite
└── package.json             # 📦 Dépendances
```

## 📁 Détail des dossiers et exemples

### 🔌 `/src/api/` - Appels API
**Rôle** : Centraliser toutes les communications avec le backend

**Exemple concret** :
```typescript
// src/api/auth.api.ts
export const authApi = {
  login: (credentials: LoginRequest): Promise<AuthResponse> => 
    apiClient.post('/auth/login', credentials),
  
  register: (userData: RegisterRequest): Promise<AuthResponse> =>
    apiClient.post('/auth/register', userData),
};
```

### 🧩 `/src/components/` - Composants réutilisables

#### `/src/components/ui/` - Composants de base
**Rôle** : Briques UI fondamentales réutilisables partout

**Exemple concret** :
```typescript
// src/components/ui/Button.tsx
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'danger';
  size: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({ variant, size, children, onClick }) => {
  return (
    <button 
      className={\`btn btn-\${variant} btn-\${size}\`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};
```

#### `/src/components/layout/` - Layouts d'application
**Rôle** : Structure générale des pages (header, sidebar, footer)

**Exemple concret** :
```typescript
// src/components/layout/MainLayout.tsx
export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};
```

#### `/src/components/common/` - Composants utilitaires
**Rôle** : Composants transversaux (loading, erreurs, etc.)

**Exemple concret** :
```typescript
// src/components/common/LoadingSpinner.tsx
export const LoadingSpinner: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  return (
    <div className={\`animate-spin rounded-full border-2 border-primary \${sizeClasses[size]}\`} />
  );
};
```

### 🎯 `/src/features/` - Fonctionnalités métier

#### Exemple : Feature Authentification (`/src/features/auth/`)
```
auth/
├── components/          # Composants spécifiques à l'auth
│   ├── LoginForm.tsx    # Formulaire de connexion
│   └── RegisterForm.tsx # Formulaire d'inscription
├── hooks/               # Hooks métier auth
│   ├── useAuth.ts      # Hook authentification
│   └── useLogin.ts     # Hook connexion
└── pages/               # Pages auth
    ├── LoginPage.tsx    # Page de connexion
    └── RegisterPage.tsx # Page d'inscription
```

### 🪝 `/src/hooks/` - Hooks génériques
**Rôle** : Logique réutilisable dans toute l'app

**Exemple concret** :
```typescript
// src/hooks/useFetch.ts
export const useFetch = <T>(url: string) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData(url).then(setData).catch(setError).finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
};
```

### 🗄️ `/src/store/` - Gestion d'état
**Rôle** : État global de l'application (utilisateur, thème, etc.)

**Exemple concret** :
```typescript
// src/store/authStore.ts
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  login: (user, token) => set({ user, token, isAuthenticated: true }),
  logout: () => set({ user: null, token: null, isAuthenticated: false }),
}));
```

### 🛠️ `/src/utils/` - Utilitaires
**Rôle** : Fonctions pures réutilisables

**Exemple concret** :
```typescript
// src/utils/formatters.ts
export const formatDate = (date: string): string => {
  return new Intl.DateTimeFormat('fr-FR').format(new Date(date));
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR'
  }).format(amount);
};
```

## 🔧 Configuration

### Alias de chemins configurés

```typescript
// Utilisez ces alias dans vos imports :
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { API_CONFIG } from '@/config/api.config';
import type { User } from '@/types';
```

### Variables d'environnement

Créez un fichier `.env.local` :
```env
VITE_API_URL=http://localhost:8081/api
VITE_APP_NAME=LynkEdu
```

## 📦 Installation

```bash
# Installation des dépendances
npm install

# Démarrage en développement
npm run dev

# Build de production
npm run build

# Preview de la build
npm run preview

# Linting
npm run lint
```

## 🚀 Développement

### Commandes disponibles

- `npm run dev` - Serveur de développement (port 3000)
- `npm run build` - Build de production
- `npm run preview` - Preview de la build
- `npm run lint` - Vérification du code

## 📖 Conventions d'équipe

### 🏷️ Nommage des fichiers

- **Composants** : `PascalCase.tsx` (ex: `UserProfile.tsx`)
- **Hooks** : `camelCase.ts` avec préfixe `use` (ex: `useAuth.ts`)
- **Types** : `camelCase.ts` (ex: `userTypes.ts`)
- **Utilitaires** : `camelCase.ts` (ex: `formatDate.ts`)
- **Pages** : `PascalCase.tsx` avec suffixe `Page` (ex: `DashboardPage.tsx`)

### 📝 Structure des composants

```typescript
// 1. Imports externes
import React from 'react';
import { useState } from 'react';

// 2. Imports internes (API, types, utils)
import { API_ENDPOINTS } from '@/config/api.config';
import type { User } from '@/types';

// 3. Imports de composants
import { Button } from '@/components/ui/Button';

// 4. Interface des props
interface UserCardProps {
  user: User;
  onEdit: (userId: string) => void;
}

// 5. Composant avec export par défaut
export const UserCard: React.FC<UserCardProps> = ({ user, onEdit }) => {
  // Hooks en premier
  const [isEditing, setIsEditing] = useState(false);

  // Handlers
  const handleEdit = () => {
    onEdit(user.id);
    setIsEditing(true);
  };

  // Render
  return (
    <div className="card">
      <h3>{user.firstName} {user.lastName}</h3>
      <Button onClick={handleEdit}>Modifier</Button>
    </div>
  );
};
```


### 🔄 Gestion des erreurs

```typescript
// Pattern de gestion d'erreur
const { data, loading, error } = useFetch<User[]>('/api/users');

if (loading) return <LoadingSpinner />;
if (error) return <ErrorMessage message={error} />;
if (!data) return <EmptyState message="Aucun utilisateur trouvé" />;

return <UserList users={data} />;
```

### 📱 Responsive Design

Utilisez les breakpoints Tailwind :
- `sm:` - 640px+
- `md:` - 768px+
- `lg:` - 1024px+
- `xl:` - 1280px+

```typescript
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
```

## 🎨 Guide des composants

### Hiérarchie des composants

1. **Atomic** (`/components/ui/`) : Button, Input, Card...
2. **Molecular** (`/components/common/`) : SearchBar, Pagination...
3. **Organism** (`/components/layout/`) : Header, Sidebar...
4. **Templates** (`/pages/`) : Pages complètes
5. **Features** (`/features/`) : Fonctionnalités métier

### Props et TypeScript

```typescript
// Utilisez des interfaces pour les props
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  onClick?: () => void;
}

// Props optionnelles avec valeurs par défaut
export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  disabled = false, 
  onClick 
}) => {
  // ...
};
```

## 🔄 Gestion d'état

### Store Zustand

```typescript
// Pattern de store par feature
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));
```

### État local vs global

- **Local** : État spécifique à un composant (formulaires, toggles)
- **Global** : État partagé (authentification, thème, notifications)

## 🌐 API et Types



### Appels API standardisés

```typescript
// Pattern d'appel API
export const userApi = {
  getUsers: (): Promise<ApiResponse<User[]>> =>
    apiClient.get(API_ENDPOINTS.USERS.LIST),
    
  getUserById: (id: string): Promise<ApiResponse<User>> =>
    apiClient.get(API_ENDPOINTS.USERS.PROFILE(id)),
};
```

## 🚀 Prêt pour le développement !

Cette architecture garantit :
- ✅ **Maintenabilité** : Code organisé et prévisible
- ✅ **Réutilisabilité** : Composants et hooks modulaires  
- ✅ **Scalabilité** : Structure adaptée aux grandes équipes
- ✅ **DX** : Excellent support TypeScript et tooling
- ✅ **Performance** : Optimisé avec Vite et React 18

**Happy coding! 🎉**

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
