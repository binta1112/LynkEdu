import React from 'react';
import { Link } from 'react-router-dom';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-6 text-gradient-primary">
            Bienvenue sur LynkEdu
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            La plateforme éducative qui connecte mentors et étudiants pour un apprentissage collaboratif et innovant.
          </p>
          
          <div className="flex gap-4 justify-center mb-12">
            <Link 
              to="/auth/login" 
              className="px-8 py-3 text-white rounded-lg font-medium transition-all duration-200 shadow-primary hover:opacity-90"
              style={{ background: 'var(--gradient-primary)' }}
            >
              Se connecter
            </Link>
            <Link 
              to="/auth/register" 
              className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all duration-200"
            >
              S'inscrire
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white p-6 rounded-xl shadow-lg border">
              <div className="w-12 h-12 rounded-lg mb-4 mx-auto gradient-primary"></div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--primary-dark)' }}>
                Mentoring
              </h3>
              <p className="text-gray-600">
                Connectez-vous avec des mentors expérimentés dans votre domaine d'études.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border">
              <div className="w-12 h-12 rounded-lg mb-4 mx-auto gradient-secondary"></div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--primary-dark)' }}>
                Apprentissage
              </h3>
              <p className="text-gray-600">
                Accédez à des ressources éducatives de qualité et des cours interactifs.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border">
              <div className="w-12 h-12 rounded-lg mb-4 mx-auto" style={{ backgroundColor: 'var(--secondary-mint)' }}></div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--primary-dark)' }}>
                Communauté
              </h3>
              <p className="text-gray-600">
                Rejoignez une communauté d'apprenants passionnés et motivés.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};