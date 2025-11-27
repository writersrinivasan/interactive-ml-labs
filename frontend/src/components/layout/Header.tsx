import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-lg">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <h1 className="text-xl font-bold text-gray-900">
                🧠 ML Labs
              </h1>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <a 
              href="/" 
              className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium"
            >
              Home
            </a>
            <a 
              href="/courses" 
              className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium"
            >
              Courses
            </a>
            <a 
              href="/login" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Login
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
