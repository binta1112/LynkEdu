import React from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { LoginForm } from '@/features/auth/components/LoginForm';

interface LoginPageProps {}

export const LoginPage: React.FC<LoginPageProps> = () => {
  const handleLogin = async (data: { email: string; password: string; rememberMe: boolean }) => {
    // TODO: Implémenter la logique de connexion
    console.log('Données de connexion:', data);
    
    // Simulation d'un appel API
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Redirection après connexion réussie
    // navigate('/dashboard');
  };

  return (
    <MainLayout>
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Connectez-vous à votre compte
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Ou{' '}
              <a href="/register" className="font-medium text-primary-600 hover:text-primary-500">
                créez un nouveau compte
              </a>
            </p>
          </div>
          
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <LoginForm onSubmit={handleLogin} />
          </div>
        </div>
      </div>
    </MainLayout>
  );
};