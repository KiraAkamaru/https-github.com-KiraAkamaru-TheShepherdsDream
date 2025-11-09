import React from 'react';
import { Note } from '../types';

interface SheepProps {
  note: Note;
  onClick: (note: Note) => void;
  isActive: boolean;
  positionClass: string;
}

const Sheep: React.FC<SheepProps> = ({ note, onClick, isActive, positionClass }) => {
    const handleClick = () => {
        onClick(note);
    };

    return (
        <div
            className={`absolute cursor-pointer select-none transition-transform duration-150 ease-in-out ${positionClass} ${isActive ? 'scale-95' : 'hover:scale-105'}`}
            onMouseDown={handleClick}
            onTouchStart={(e) => {
                e.preventDefault();
                handleClick();
            }}
            role="button"
            tabIndex={0}
            aria-label={`Play note ${note}`}
        >
            <div className="relative w-28 h-20 md:w-36 md:h-28">
                {/* Body */}
                <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] h-[90%] bg-[#f0ede4] rounded-t-[50%] rounded-b-[45%] shadow-lg transition-all duration-150 ${isActive ? 'bg-[#fff9e6] shadow-amber-200 shadow-xl' : 'bg-[#f0ede4]'}`}></div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[85%] bg-white/70 rounded-t-[50%] rounded-b-[45%]"></div>


                {/* Head */}
                <div className="absolute -left-3 top-1/2 -translate-y-3/4 w-14 h-12 md:w-16 md:h-14 bg-[#dcd7cb] rounded-full shadow-md z-10">
                    {/* Eyes */}
                    <div className={`absolute top-1/2 -translate-y-1/2 left-4 w-1.5 h-2 md:w-2 md:h-2.5 bg-[#706c61] rounded-full transition-transform duration-100 ${isActive ? 'scale-y-25' : 'scale-y-100'}`}></div>
                    <div className={`absolute top-1/2 -translate-y-1/2 left-7 w-1.5 h-2 md:w-2 md:h-2.5 bg-[#706c61] rounded-full transition-transform duration-100 ${isActive ? 'scale-y-25' : 'scale-y-100'}`}></div>

                    {/* Ears */}
                    <div className="absolute -top-1 left-2 w-5 h-6 bg-[#dcd7cb] rounded-full -rotate-45 shadow-sm"></div>
                    <div className="absolute -top-1 right-2 w-5 h-6 bg-[#dcd7cb] rounded-full rotate-45 shadow-sm"></div>
                </div>

                {/* Legs */}
                <div className="absolute -bottom-1 left-4 w-5 h-5 bg-[#dcd7cb] rounded-b-full shadow-inner"></div>
                <div className="absolute -bottom-1 left-9 w-5 h-5 bg-[#dcd7cb] rounded-b-full shadow-inner"></div>
                <div className="absolute -bottom-1 right-9 w-5 h-5 bg-[#dcd7cb] rounded-b-full shadow-inner"></div>
                <div className="absolute -bottom-1 right-4 w-5 h-5 bg-[#dcd7cb] rounded-b-full shadow-inner"></div>
            </div>
        </div>
    );
};

export default Sheep;