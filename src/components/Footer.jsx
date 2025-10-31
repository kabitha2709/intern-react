import React from 'react';

const Footer = ({ email, phone, address }) => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 mt-auto">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap gap-8 justify-center">
          <div className="flex items-center gap-2">
            <span>📧</span>
            <span>{email || 'email@example.com'}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>📞</span>
            <span>{phone || '+1 234 567 8900'}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>📍</span>
            <span>{address || '123 Main St, City, Country'}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;