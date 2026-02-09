import React from 'react';

interface SocialButton {
  name: string;
  url: string;
  gradient: string;
  shadow: string;
}

const buttons: SocialButton[] = [
  { 
    name: 'YouTube', 
    url: 'https://youtube.com', 
    gradient: 'from-red-600 to-red-500', 
    shadow: 'shadow-[0_9px_0_rgb(153,27,27)] hover:shadow-[0_5px_0_rgb(153,27,27)]' 
  },
  { 
    name: 'WhatsApp', 
    url: 'https://wa.me/', 
    gradient: 'from-green-600 to-green-500', 
    shadow: 'shadow-[0_9px_0_rgb(20,83,45)] hover:shadow-[0_5px_0_rgb(20,83,45)]' 
  },
  { 
    name: 'Facebook', 
    url: 'https://facebook.com', 
    gradient: 'from-blue-700 to-blue-600', 
    shadow: 'shadow-[0_9px_0_rgb(30,58,138)] hover:shadow-[0_5px_0_rgb(30,58,138)]' 
  },
  { 
    name: 'GitHub', 
    url: 'https://github.com', 
    gradient: 'from-gray-800 to-gray-700', 
    shadow: 'shadow-[0_9px_0_rgb(0,0,0)] hover:shadow-[0_5px_0_rgb(0,0,0)]' 
  },
  { 
    name: 'Twitter', 
    url: 'https://twitter.com', 
    gradient: 'from-sky-500 to-sky-400', 
    shadow: 'shadow-[0_9px_0_rgb(7,89,133)] hover:shadow-[0_5px_0_rgb(7,89,133)]' 
  },
];

const AnimatedButtons: React.FC = () => {
  return (
    <div className="flex flex-wrap justify-center items-center gap-6 p-4">
      {buttons.map((btn) => (
        <a
          key={btn.name}
          href={btn.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`
            relative px-8 py-4 text-white font-bold text-lg
            bg-gradient-to-br ${btn.gradient}
            rounded-2xl transition-all duration-150 active:translate-y-[4px] active:shadow-none
            hover:translate-y-[4px] ${btn.shadow}
            flex items-center justify-center min-w-[140px]
            sm:min-w-[160px] md:min-w-[180px]
          `}
        >
          {btn.name}
        </a>
      ))}
    </div>
  );
};

export default AnimatedButtons;