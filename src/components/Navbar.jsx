import React from 'react';

const Navbar = ({ links }) => {
  return (
    <nav className="bg-gray-800 text-white shadow-md">
      <div className="container mx-auto px-6 py-4">
        <ul className="flex space-x-8">
          {links.map((link, index) => (
            <li key={index}>
              <a 
                href={link.url || '#'} 
                className="hover:text-blue-400 transition-colors duration-200"
              >
                {link.label || `Link ${index + 1}`}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;