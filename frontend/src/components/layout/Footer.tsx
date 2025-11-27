import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-lg font-semibold">Interactive ML Labs</h3>
            <p className="text-gray-300 text-sm">Learn machine learning through hands-on practice</p>
          </div>
          
          <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6">
            <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
              About
            </a>
            <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
              Courses
            </a>
            <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
              Support
            </a>
            <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
              Privacy
            </a>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-4 pt-4 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Interactive ML Labs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
