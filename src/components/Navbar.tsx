import React, { useState } from 'react';

interface NavItemProps {
  label: string;
  targetId: string;
}

const NavItem: React.FC<NavItemProps> = ({ label, targetId }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <a
      href={`#${targetId}`}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        color: isHovered ? '#E1E0CC' : 'rgba(225, 224, 204, 0.8)',
        transition: 'color 0.2s ease',
      }}
      className="cursor-pointer font-medium uppercase tracking-wider"
    >
      {label}
    </a>
  );
};

export const Navbar: React.FC = () => {
  const items = [
    { label: 'Story', targetId: 'about' },
    { label: 'Innovation Hub', targetId: 'features' },
    { label: 'AI Projects', targetId: 'features' },
    { label: 'Telegram', targetId: 'features' },
    { label: 'Inquiries', targetId: 'contact' },
  ];

  return (
    <nav className="absolute top-0 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-black rounded-b-2xl md:rounded-b-3xl px-6 py-3 md:px-10 border-b border-x border-[#E1E0CC]/10 flex items-center justify-center shadow-lg shadow-black/80 backdrop-blur-md">
        <ul className="flex items-center gap-3 sm:gap-6 md:gap-12 lg:gap-14 text-[10px] sm:text-xs md:text-sm whitespace-nowrap">
          {items.map((item, idx) => (
            <li key={idx}>
              <NavItem label={item.label} targetId={item.targetId} />
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
