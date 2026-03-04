import React from 'react';
import { Link } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <nav className="mb-8">
            <Link 
              to="/" 
              className="text-primary-500 hover:text-primary-600 transition-colors"
            >
              ← Retour à l'accueil
            </Link>
          </nav>

          <h1 className="text-4xl font-bold mb-8" style={{ color: 'var(--primary-dark)' }}>
            À propos de LynkEdu
          </h1>

          <div className="bg-white rounded-xl shadow-sm border p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4" style={{ color: 'var(--primary-blue)' }}>
              Notre Mission
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              LynkEdu est née de la conviction que l'apprentissage est plus efficace quand il est guidé, 
              personnalisé et collaboratif. Notre plateforme connecte étudiants et mentors pour créer 
              un écosystème éducatif innovant.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Nous croyons que chaque étudiant mérite d'avoir accès à un mentoring de qualité, 
              peu importe sa situation géographique ou ses moyens financiers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--secondary-cyan)' }}>
                Pour les Étudiants
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Accès à des mentors experts</li>
                <li>• Ressources pédagogiques personnalisées</li>
                <li>• Suivi de progression</li>
                <li>• Communauté d'entraide</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--accent-coral)' }}>
                Pour les Mentors
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Partage d'expertise</li>
                <li>• Impact social positif</li>
                <li>• Outils de gestion avancés</li>
                <li>• Reconnaissance professionnelle</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link 
              to="/dashboard" 
              className="px-8 py-3 text-white rounded-lg font-medium transition-all duration-200 shadow-primary hover:opacity-90 inline-block"
              style={{ background: 'var(--gradient-primary)' }}
            >
              Découvrir le Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};