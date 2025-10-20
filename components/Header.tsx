
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/30 border-b border-gray-700 backdrop-blur-sm py-4 px-4 sm:px-8">
      <div className="container mx-auto text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-wider">
          AWS Autoscaling <span className="text-cyan-400">Simulator</span>
        </h1>
        <p className="text-gray-400 mt-2 text-sm md:text-base">
          Visualizing Elastic Load Balancing and Auto Scaling under a simulated DDoS attack.
        </p>
      </div>
    </header>
  );
};

export default Header;
