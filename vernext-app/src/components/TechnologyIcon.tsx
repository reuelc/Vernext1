"use client";

import { useState } from 'react';

interface TechnologyIconProps {
  icon: React.ReactNode;
  name: string;
}

const TechnologyIcon = ({ icon, name }: TechnologyIconProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative flex flex-col items-center cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="bg-gray-100 p-4 rounded-full transition-all duration-300 hover:bg-gray-200 hover:scale-110">
        {icon}
      </div>
      {isHovered && (
        <div className="absolute -top-12 px-3 py-1.5 bg-brand-dark-teal text-white text-sm rounded-md shadow-lg transition-opacity duration-300">
          {name}
          <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-brand-dark-teal"></div>
        </div>
      )}
    </div>
  );
};

export default TechnologyIcon;
