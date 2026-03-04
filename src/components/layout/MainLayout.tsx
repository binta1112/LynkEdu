import React from 'react';

interface HeaderProps {
  children?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ children }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary-600">LynkEdu</h1>
          </div>

          {/* Navigation ou contenu personnalisé */}
          <div className="flex items-center space-x-4">
            {children}
          </div>
        </div>
      </div>
    </header>
  );
};

interface MainLayoutProps {
  children: React.ReactNode;
  header?: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, header }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header>{header}</Header>
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
};