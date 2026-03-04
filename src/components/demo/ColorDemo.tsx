import React from 'react';
import { Button } from '@/components/ui/Button';

export const ColorDemo: React.FC = () => {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2 text-gradient-primary">
          LynkEdu Platform
        </h1>
        <p className="text-lg text-gray-600">
          Découvrez notre nouvelle palette de couleurs inspirée de la maquette
        </p>
      </div>

      {/* Section Boutons */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800">Boutons</h2>
        <div className="flex gap-4 flex-wrap">
          <Button variant="primary">Bouton Principal</Button>
          <Button variant="secondary">Bouton Secondaire</Button>
          <Button variant="outline">Bouton Outline</Button>
          <Button variant="danger">Bouton Danger</Button>
        </div>
      </div>

      {/* Section Palette de couleurs */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800">Palette de couleurs</h2>
        
        {/* Couleurs principales */}
        <div>
          <h3 className="text-lg font-medium mb-2">Couleurs principales</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div 
                className="w-20 h-20 rounded-lg mx-auto mb-2 border"
                style={{ backgroundColor: 'var(--primary-blue)' }}
              />
              <p className="text-sm font-medium">Primary Blue</p>
              <p className="text-xs text-gray-500">#4A9FF5</p>
            </div>
            <div className="text-center">
              <div 
                className="w-20 h-20 rounded-lg mx-auto mb-2 border"
                style={{ backgroundColor: 'var(--primary-dark)' }}
              />
              <p className="text-sm font-medium">Primary Dark</p>
              <p className="text-xs text-gray-500">#1A2332</p>
            </div>
            <div className="text-center">
              <div 
                className="w-20 h-20 rounded-lg mx-auto mb-2 border"
                style={{ backgroundColor: 'var(--primary-light)' }}
              />
              <p className="text-sm font-medium">Primary Light</p>
              <p className="text-xs text-gray-500">#E8F4FD</p>
            </div>
          </div>
        </div>

        {/* Couleurs secondaires */}
        <div>
          <h3 className="text-lg font-medium mb-2">Couleurs secondaires</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div 
                className="w-20 h-20 rounded-lg mx-auto mb-2 border"
                style={{ backgroundColor: 'var(--secondary-cyan)' }}
              />
              <p className="text-sm font-medium">Secondary Cyan</p>
              <p className="text-xs text-gray-500">#5CB8E6</p>
            </div>
            <div className="text-center">
              <div 
                className="w-20 h-20 rounded-lg mx-auto mb-2 border"
                style={{ backgroundColor: 'var(--secondary-mint)' }}
              />
              <p className="text-sm font-medium">Secondary Mint</p>
              <p className="text-xs text-gray-500">#A8E6CF</p>
            </div>
          </div>
        </div>

        {/* Couleurs accent */}
        <div>
          <h3 className="text-lg font-medium mb-2">Couleurs accent</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div 
                className="w-20 h-20 rounded-lg mx-auto mb-2 border"
                style={{ backgroundColor: 'var(--accent-coral)' }}
              />
              <p className="text-sm font-medium">Accent Coral</p>
              <p className="text-xs text-gray-500">#FF9A8B</p>
            </div>
            <div className="text-center">
              <div 
                className="w-20 h-20 rounded-lg mx-auto mb-2 border"
                style={{ backgroundColor: 'var(--accent-peach)' }}
              />
              <p className="text-sm font-medium">Accent Peach</p>
              <p className="text-xs text-gray-500">#FFB199</p>
            </div>
          </div>
        </div>
      </div>

      {/* Section Gradients */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800">Gradients</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="gradient-primary w-full h-20 rounded-lg mb-2"></div>
            <p className="text-sm font-medium">Gradient Principal</p>
          </div>
          <div className="text-center">
            <div className="gradient-secondary w-full h-20 rounded-lg mb-2"></div>
            <p className="text-sm font-medium">Gradient Secondaire</p>
          </div>
          <div className="text-center">
            <div className="gradient-hero w-full h-20 rounded-lg mb-2 border"></div>
            <p className="text-sm font-medium">Gradient Hero</p>
          </div>
        </div>
      </div>

      {/* Section Cards avec ombres */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800">Cards & Ombres</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-primary border">
            <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--primary-blue)' }}>
              Card avec ombre primaire
            </h3>
            <p className="text-gray-600">
              Cette card utilise une ombre personnalisée avec la couleur primaire.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-secondary border">
            <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--secondary-cyan)' }}>
              Card avec ombre secondaire
            </h3>
            <p className="text-gray-600">
              Cette card utilise une ombre personnalisée avec la couleur secondaire.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};