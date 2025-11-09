
import React from 'react';
import { AmbientMode } from '../types';

interface ControlsProps {
  isRecording: boolean;
  onRecordToggle: () => void;
  onPlay: () => void;
  isHarmonyMode: boolean;
  onHarmonyToggle: () => void;
  hasRecording: boolean;
  isPlayingBack: boolean;
  ambientMode: AmbientMode;
  onAmbientModeChange: () => void;
}

const RecordIcon = ({ isRecording }: { isRecording: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <circle cx="12" cy="12" r="9" className={isRecording ? 'fill-red-500' : 'fill-gray-400'} />
    </svg>
);

const PlayIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M10 16.5l6-4.5-6-4.5v9zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
    </svg>
);

const HarmonyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
    </svg>
);

const AmbientIcon = ({ mode }: { mode: AmbientMode }) => {
    if (mode === 'off') {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" clipRule="evenodd" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l-4-4m0 4l4-4" />
            </svg>
        );
    }
    if (mode === 'wind') {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h3m15 0h-3m-9-6h3m-3 12h3" />
            </svg>
        );
    }
    if (mode === 'rain') {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-2-9.47V9a5 5 0 10-10 0v.53a4 4 0 00-1 7.94zM12 17v4m-4-2v2m8-2v2" />
            </svg>
        );
    }
    if (mode === 'forest') {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-9m-4.243-2.243a6 6 0 118.486 0M12 9v0" />
            </svg>
        );
    }
    // 'calm' icon
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12c.988-4.025 4.53-7 8.944-7 4.413 0 7.956 2.975 8.944 7M21 12c-.988 4.025-4.53 7-8.944 7-4.413 0-7.956-2.975-8.944-7" />
        </svg>
    );
};


const ControlButton: React.FC<{ onClick: () => void; disabled?: boolean; children: React.ReactNode; 'aria-label': string; title: string; className?: string }> = ({ children, className = '', ...props }) => (
    <button
        className={`relative p-3 bg-[#EAE6D9] rounded-full shadow-md hover:shadow-lg disabled:shadow-inner disabled:opacity-50 disabled:cursor-not-allowed transition-all text-[#706c61] ${className}`}
        {...props}
    >
        {children}
    </button>
);


const Controls: React.FC<ControlsProps> = ({ isRecording, onRecordToggle, onPlay, isHarmonyMode, onHarmonyToggle, hasRecording, isPlayingBack, ambientMode, onAmbientModeChange }) => {
  const ambientTitles: Record<AmbientMode, string> = {
    calm: 'Ambient: Calm',
    wind: 'Ambient: Wind',
    rain: 'Ambient: Rain',
    forest: 'Ambient: Forest',
    off: 'Ambient: Off',
  };

  return (
    <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 p-2 bg-[#f6f3ea]/50 backdrop-blur-sm rounded-full">
      <ControlButton onClick={onAmbientModeChange} disabled={isHarmonyMode} aria-label="Change ambient sound" title={ambientTitles[ambientMode]}>
        <AmbientIcon mode={ambientMode} />
      </ControlButton>
      <ControlButton onClick={onRecordToggle} disabled={isPlayingBack || isHarmonyMode} aria-label={isRecording ? 'Stop recording' : 'Start recording'} title={isRecording ? 'Stop Recording' : 'Record Loop (8s)'}>
        <RecordIcon isRecording={isRecording} />
      </ControlButton>
      <ControlButton onClick={onPlay} disabled={!hasRecording || isRecording || isPlayingBack || isHarmonyMode} aria-label="Play recording" title="Play Loop">
        <PlayIcon />
      </ControlButton>
      <ControlButton onClick={onHarmonyToggle} disabled={isRecording || isPlayingBack} aria-label={isHarmonyMode ? "Disable harmony mode" : "Enable harmony mode"} title={isHarmonyMode ? "Stop Harmony" : "Harmony Mode"}>
        <HarmonyIcon />
        {isHarmonyMode && <div className="absolute top-1 right-1 w-2.5 h-2.5 bg-green-400 rounded-full ring-2 ring-white/50"></div>}
      </ControlButton>
    </div>
  );
};

export default Controls;