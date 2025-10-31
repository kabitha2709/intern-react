import React from 'react';

const Header = ({ title, imageUrl }) => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 shadow-lg">
      <div className="container mx-auto flex items-center justify-between">
        <h1 className="text-4xl font-bold">{title || 'My Dashboard'}</h1>
        {imageUrl && (
          <img 
            src={imageUrl} 
            alt="Header" 
            className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-xl" 
          />
        )}
      </div>
    </header>
  );
};

export default Header;