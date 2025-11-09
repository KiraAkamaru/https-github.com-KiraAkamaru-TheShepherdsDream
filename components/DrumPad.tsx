
import React from 'react';

interface DrumPadProps {
  label: string;
  onClick: () => void;
  isActive: boolean;
  arcPositionClass: string;
}

const DrumPad: React.FC<DrumPadProps> = ({ label, onClick, isActive, arcPositionClass }) => {
  const baseClasses = 'relative w-28 h-28 md:w-40 md:h-40 rounded-full flex items-center justify-center cursor-pointer select-none transition-all duration-150 ease-in-out';
  const styleClasses = 'bg-[#EAE6D9] text-[#706c61] shadow-lg hover:shadow-xl focus:outline-none';
  const activeClasses = isActive ? 'scale-110 shadow-2xl shadow-amber-300/60' : 'hover:scale-105';

  return (
    <div
      className={`${baseClasses} ${styleClasses} ${activeClasses} ${arcPositionClass}`}
      onMouseDown={onClick}
      onTouchStart={(e) => {
        e.preventDefault();
        onClick();
      }}
      role="button"
      tabIndex={0}
      aria-label={`Play note ${label}`}
    >
      <span className="text-3xl md:text-5xl font-light">{label}</span>
    </div>
  );
};

export default DrumPad;
