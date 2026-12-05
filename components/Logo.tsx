import React from 'react';

const Logo: React.FC = () => {
  return (
    <div className="group relative flex h-10 w-10 cursor-pointer items-center justify-center transition-transform hover:scale-105 active:scale-95 md:h-12 md:w-12">
      {/* SVG Logo Graphic */}
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        
        {/* Abstract Box Background */}
        <rect
          x="4" y="4" width="92" height="92" rx="24"
          stroke="#ffffff" 
          strokeWidth="4" 
          strokeOpacity="0.1"
          className="group-hover:stroke-neon/50 transition-colors duration-500"
        />
        
        {/* The Sharp Geometric 'A' */}
        <path
          d="M50 22L22 75H38L50 46L62 75H78L50 22Z"
          fill="#ffffff"
        />
        
        {/* The Neon Core (Dot) */}
        <circle
          cx="50" cy="64" r="7"
          fill="#CCFF00" // Neon Color
          className="group-hover:filter group-hover:drop-shadow-[0_0_12px_rgba(204,255,0,0.8)] transition-all duration-300"
        />
      </svg>
    </div>
  );
};

export default Logo;
