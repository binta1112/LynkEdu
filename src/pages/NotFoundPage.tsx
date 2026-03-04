import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-gradient-primary">404</h1>
        </div>
        
        <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--primary-dark)' }}>
          Page non trouvée
        </h2>
        
        <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
          Oops ! Il semblerait que la page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        
        <div className="flex gap-4 justify-center">
          <Link 
            to="/" 
            className="px-8 py-3 text-white rounded-lg font-medium transition-all duration-200 shadow-primary hover:opacity-90"
            style={{ background: 'var(--gradient-primary)' }}
          >
            Retour à l'accueil
          </Link>
          <Link 
            to="/dashboard" 
            className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all duration-200"
          >
            Aller au Dashboard
          </Link>
        </div>
        
        <div className="mt-12">
          <div className="w-64 h-64 mx-auto rounded-full gradient-hero border-8 border-white shadow-lg flex items-center justify-center">
            <div className="text-6xl">🔍</div>
          </div>
        </div>
      </div>
    </div>
  );
};