import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black border-t border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Software Developer Portfolio. All rights reserved.</p>
        <p className="mt-2">Built with React, TypeScript & Tailwind CSS.</p>
      </div>
    </footer>
  );
};