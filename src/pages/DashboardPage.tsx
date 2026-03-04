import React from 'react';
import { Link } from 'react-router-dom';

export const DashboardPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="container mx-auto px-4 py-8">
        <nav className="mb-8 flex justify-between items-center">
          <Link 
            to="/" 
            className="text-primary-500 hover:text-primary-600 transition-colors"
          >
            ← Retour à l'accueil
          </Link>
          <div className="flex gap-4">
            <Link 
              to="/about" 
              className="text-gray-600 hover:text-gray-800 transition-colors"
            >
              À propos
            </Link>
            <Link 
              to="/auth/login" 
              className="px-4 py-2 text-white rounded-lg font-medium transition-all duration-200"
              style={{ background: 'var(--primary-blue)' }}
            >
              Connexion
            </Link>
          </div>
        </nav>

        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--primary-dark)' }}>
            Dashboard LynkEdu
          </h1>
          <p className="text-gray-600 mb-8">
            Gérez vos activités d'apprentissage et de mentoring
          </p>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Cours actifs</p>
                  <p className="text-2xl font-bold" style={{ color: 'var(--primary-blue)' }}>12</p>
                </div>
                <div className="w-10 h-10 rounded-lg gradient-primary"></div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Mentors connectés</p>
                  <p className="text-2xl font-bold" style={{ color: 'var(--secondary-cyan)' }}>5</p>
                </div>
                <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: 'var(--secondary-cyan)' }}></div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Heures d'étude</p>
                  <p className="text-2xl font-bold" style={{ color: 'var(--accent-coral)' }}>48h</p>
                </div>
                <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: 'var(--accent-coral)' }}></div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Progression</p>
                  <p className="text-2xl font-bold" style={{ color: 'var(--secondary-mint)' }}>78%</p>
                </div>
                <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: 'var(--secondary-mint)' }}></div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cours récents */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--primary-dark)' }}>
                Cours récents
              </h2>
              <div className="space-y-4">
                {[
                  { title: 'React & TypeScript', progress: 85, mentor: 'Dr. Sarah Martin' },
                  { title: 'Node.js Backend', progress: 60, mentor: 'Prof. Jean Dupont' },
                  { title: 'Design Patterns', progress: 40, mentor: 'Marie Dubois' },
                ].map((course, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div>
                      <h3 className="font-medium" style={{ color: 'var(--primary-dark)' }}>
                        {course.title}
                      </h3>
                      <p className="text-sm text-gray-600">Mentor: {course.mentor}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium" style={{ color: 'var(--primary-blue)' }}>
                        {course.progress}%
                      </p>
                      <div className="w-20 h-2 bg-gray-200 rounded-full">
                        <div 
                          className="h-2 rounded-full"
                          style={{ 
                            width: `${course.progress}%`,
                            background: 'var(--gradient-primary)'
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activités récentes */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--primary-dark)' }}>
                Activités récentes
              </h2>
              <div className="space-y-4">
                {[
                  { action: 'Nouveau cours terminé', time: 'Il y a 2h', type: 'success' },
                  { action: 'Session mentor programmée', time: 'Il y a 5h', type: 'info' },
                  { action: 'Badge obtenu', time: 'Hier', type: 'achievement' },
                  { action: 'Projet soumis', time: 'Il y a 2 jours', type: 'neutral' },
                ].map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div 
                      className="w-3 h-3 rounded-full mt-2"
                      style={{ 
                        backgroundColor: activity.type === 'success' ? 'var(--secondary-mint)' :
                                       activity.type === 'info' ? 'var(--primary-blue)' :
                                       activity.type === 'achievement' ? 'var(--accent-coral)' :
                                       'var(--neutral-400)'
                      }}
                    ></div>
                    <div>
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};