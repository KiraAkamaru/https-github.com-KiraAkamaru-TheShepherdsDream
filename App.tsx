
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Note, RecordedEvent, AmbientMode } from './types';
import { PENTATONIC_SCALE, RECORDING_DURATION_MS, HARMONY_INTERVAL_MS, SHEEP_PAD_POSITIONS, HARMONY_CHORDS } from './constants';
import { useAudioEngine } from './hooks/useAudioEngine';
import Sheep from './components/Sheep';
import Controls from './components/Controls';

type ActivePads = { [key in Note]?: boolean };

const App: React.FC = () => {
  const { playNote, startCalmPad, startWindPad, startRainPad, startForestPad, stopAmbientPad, startHarmonyPad, getAudioContext } = useAudioEngine();
  const [activePads, setActivePads] = useState<ActivePads>({});
  const [isRecording, setIsRecording] = useState(false);
  const [recordedSequence, setRecordedSequence] = useState<RecordedEvent[]>([]);
  const [isPlayingBack, setIsPlayingBack] = useState(false);
  const [isHarmonyMode, setIsHarmonyMode] = useState(false);
  const [hasInitialized, setHasInitialized] = useState(false);
  const [ambientMode, setAmbientMode] = useState<AmbientMode>('calm');

  const recordingStartTimeRef = useRef<number>(0);
  const recordingTimeoutRef = useRef<number | null>(null);
  const harmonyIntervalRef = useRef<number | null>(null);
  const playbackTimeoutsRef = useRef<number[]>([]);

  const triggerPad = useCallback((note: Note) => {
    playNote(note);
    setActivePads(prev => ({ ...prev, [note]: true }));
    setTimeout(() => {
      setActivePads(prev => ({ ...prev, [note]: false }));
    }, 150);
  }, [playNote]);

  const handlePadClick = useCallback((note: Note) => {
    if (!hasInitialized) return;
    triggerPad(note);
    if (isRecording) {
      const time = Date.now() - recordingStartTimeRef.current;
      if (time < RECORDING_DURATION_MS) {
        setRecordedSequence(prev => [...prev, { note, time }]);
      }
    }
  }, [isRecording, triggerPad, hasInitialized]);
  
  const handleRecordToggle = useCallback(() => {
    if (isRecording) {
      // Stop recording
      setIsRecording(false);
      if (recordingTimeoutRef.current) clearTimeout(recordingTimeoutRef.current);
      recordingTimeoutRef.current = null;
    } else {
      // Start recording
      setIsRecording(true);
      setRecordedSequence([]);
      recordingStartTimeRef.current = Date.now();
      recordingTimeoutRef.current = window.setTimeout(() => {
        setIsRecording(false);
      }, RECORDING_DURATION_MS);
    }
  }, [isRecording]);

  const handlePlay = useCallback(() => {
    if (isPlayingBack || recordedSequence.length === 0) return;
    setIsPlayingBack(true);
    
    recordedSequence.forEach(event => {
      const timeout = window.setTimeout(() => {
        triggerPad(event.note);
      }, event.time);
      playbackTimeoutsRef.current.push(timeout);
    });

    const maxTime = recordedSequence.reduce((max, e) => Math.max(max, e.time), 0);
    const totalDuration = Math.min(maxTime + 500, RECORDING_DURATION_MS);
    
    const playbackEndTimeout = window.setTimeout(() => {
      setIsPlayingBack(false);
      playbackTimeoutsRef.current = [];
    }, totalDuration);
    playbackTimeoutsRef.current.push(playbackEndTimeout);
    
  }, [recordedSequence, isPlayingBack, triggerPad]);

  const handleHarmonyToggle = useCallback(() => {
    setIsHarmonyMode(prev => !prev);
  }, []);

  const handleAmbientModeChange = useCallback(() => {
    setAmbientMode(prev => {
        if (prev === 'calm') return 'wind';
        if (prev === 'wind') return 'rain';
        if (prev === 'rain') return 'forest';
        if (prev === 'forest') return 'off';
        return 'calm';
    });
  }, []);

  // Effect for handling ambient sounds
  useEffect(() => {
    if (!hasInitialized || isHarmonyMode) return;

    if (ambientMode === 'calm') {
        startCalmPad();
    } else if (ambientMode === 'wind') {
        startWindPad();
    } else if (ambientMode === 'rain') {
        startRainPad();
    } else if (ambientMode === 'forest') {
        startForestPad();
    } else {
        stopAmbientPad();
    }
  }, [ambientMode, hasInitialized, isHarmonyMode, startCalmPad, startWindPad, stopAmbientPad, startRainPad, startForestPad]);

  // Effect for handling harmony mode, which overrides ambient sounds
  useEffect(() => {
    if (isHarmonyMode) {
      if (hasInitialized) {
        startHarmonyPad();
      }
      const playHarmony = () => {
        const chord = HARMONY_CHORDS[Math.floor(Math.random() * HARMONY_CHORDS.length)];
        chord.forEach((note, index) => {
          setTimeout(() => {
            triggerPad(note as Note);
          }, index * (120 + Math.random() * 50));
        });
      };
      playHarmony();
      harmonyIntervalRef.current = window.setInterval(playHarmony, HARMONY_INTERVAL_MS);
    } else {
      if (harmonyIntervalRef.current) {
        clearInterval(harmonyIntervalRef.current);
      }
      // When harmony stops, revert to the selected ambient mode
      if (hasInitialized) {
        if (ambientMode === 'calm') startCalmPad();
        else if (ambientMode === 'wind') startWindPad();
        else if (ambientMode === 'rain') startRainPad();
        else if (ambientMode === 'forest') startForestPad();
        else stopAmbientPad();
      }
    }

    return () => {
      if (harmonyIntervalRef.current) {
        clearInterval(harmonyIntervalRef.current);
      }
    };
  }, [isHarmonyMode, triggerPad, hasInitialized, ambientMode, startCalmPad, startWindPad, stopAmbientPad, startHarmonyPad, startRainPad, startForestPad]);

  const initializeAudio = () => {
    if (hasInitialized) return;
    const context = getAudioContext();
    if (context) {
        if (context.state === 'suspended') {
            context.resume().then(() => setHasInitialized(true));
        } else {
            setHasInitialized(true);
        }
    }
  };

  return (
    <div className="relative w-screen h-screen flex flex-col items-center justify-center overflow-hidden" onMouseDown={initializeAudio} onTouchStart={initializeAudio}>
        {!hasInitialized && (
            <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center p-4">
                <div className="cursor-pointer p-8 rounded-lg">
                    <h1 className="text-4xl md:text-6xl text-white font-light mb-4" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.7)' }}>Shepherd's Dream</h1>
                    <p className="text-white/80 text-lg animate-pulse" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.7)' }}>Click or tap to begin</p>
                </div>
            </div>
        )}

      {hasInitialized && (
        <>
          <div className="relative w-full max-w-xl lg:max-w-3xl h-60 md:h-80 -mt-16 md:-mt-20">
            {PENTATONIC_SCALE.map((noteInfo, index) => (
              <Sheep
                key={noteInfo.name}
                note={noteInfo.name}
                onClick={handlePadClick}
                isActive={!!activePads[noteInfo.name]}
                positionClass={SHEEP_PAD_POSITIONS[index]}
              />
            ))}
          </div>
          <Controls
              isRecording={isRecording}
              onRecordToggle={handleRecordToggle}
              onPlay={handlePlay}
              isHarmonyMode={isHarmonyMode}
              onHarmonyToggle={handleHarmonyToggle}
              hasRecording={recordedSequence.length > 0}
              isPlayingBack={isPlayingBack}
              ambientMode={ambientMode}
              onAmbientModeChange={handleAmbientModeChange}
          />
        </>
      )}
    </div>
  );
};

export default App;
