
import { useRef, useCallback, useEffect } from 'react';
import { Note } from '../types';
import { PENTATONIC_SCALE } from '../constants';

const NOTE_MAP = new Map(PENTATONIC_SCALE.map(note => [note.name, note.freq]));

export const useAudioEngine = () => {
  const audioContextRef = useRef<AudioContext | null>(null);
  const ambientSourceRef = useRef<AudioNode[]>([]);

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
        try {
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        } catch (e) {
            console.error("Web Audio API is not supported in this browser", e);
        }
    }
    return audioContextRef.current;
  }, []);

  const playNote = useCallback((note: Note) => {
    const context = getAudioContext();
    if (!context) return;
    
    if (context.state === 'suspended') {
      context.resume();
    }

    const freq = NOTE_MAP.get(note);
    if (!freq) return;

    const osc = context.createOscillator();
    const gainNode = context.createGain();

    osc.connect(gainNode);
    gainNode.connect(context.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, context.currentTime);

    // Percussion envelope
    gainNode.gain.setValueAtTime(0, context.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.7, context.currentTime + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 1.5);

    osc.start(context.currentTime);
    osc.stop(context.currentTime + 1.5);
  }, [getAudioContext]);
  
  const stopAmbientPad = useCallback(() => {
    ambientSourceRef.current.forEach(node => {
        try {
            if (node instanceof OscillatorNode || node instanceof AudioBufferSourceNode) {
              node.stop();
            }
            node.disconnect();
        } catch(e) {
            // Can ignore errors here if already stopped
        }
    });
    ambientSourceRef.current = [];
  }, []);

  const startCalmPad = useCallback(() => {
    const context = getAudioContext();
    if (!context) return;

    stopAmbientPad();

    if (context.state === 'suspended') {
      context.resume();
    }
    
    const osc = context.createOscillator();
    const gain = context.createGain();
    
    osc.type = 'sine';
    osc.frequency.value = PENTATONIC_SCALE[0].freq / 4; // Low C
    gain.gain.value = 0.03; // Very quiet

    osc.connect(gain);
    gain.connect(context.destination);
    osc.start();
    
    ambientSourceRef.current = [osc, gain];
  }, [getAudioContext, stopAmbientPad]);

  const startWindPad = useCallback(() => {
    const context = getAudioContext();
    if (!context) return;

    stopAmbientPad();

    if (context.state === 'suspended') {
      context.resume();
    }
    
    const bufferSize = context.sampleRate * 2;
    const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
    }

    const noiseSource = context.createBufferSource();
    noiseSource.buffer = buffer;
    noiseSource.loop = true;

    const biquadFilter = context.createBiquadFilter();
    biquadFilter.type = 'lowpass';
    biquadFilter.frequency.setValueAtTime(400, context.currentTime);
    biquadFilter.Q.setValueAtTime(10, context.currentTime);
    
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.05, context.currentTime);

    noiseSource.connect(biquadFilter);
    biquadFilter.connect(gain);
    gain.connect(context.destination);
    noiseSource.start();

    ambientSourceRef.current = [noiseSource, biquadFilter, gain];
  }, [getAudioContext, stopAmbientPad]);

  const startRainPad = useCallback(() => {
    const context = getAudioContext();
    if (!context) return;

    stopAmbientPad();

    if (context.state === 'suspended') {
      context.resume();
    }

    const bufferSize = context.sampleRate * 4;
    const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const noiseSource = context.createBufferSource();
    noiseSource.buffer = buffer;
    noiseSource.loop = true;

    const highpass = context.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.value = 1000;
    highpass.Q.value = 0.5;

    const lowpass = context.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 400;
    lowpass.Q.value = 1;

    const gain = context.createGain();
    gain.gain.value = 0.1;

    noiseSource.connect(highpass);
    noiseSource.connect(lowpass);
    highpass.connect(gain);
    lowpass.connect(gain);
    gain.connect(context.destination);

    noiseSource.start();

    ambientSourceRef.current = [noiseSource, highpass, lowpass, gain];
  }, [getAudioContext, stopAmbientPad]);

  const startForestPad = useCallback(() => {
    const context = getAudioContext();
    if (!context) return;

    stopAmbientPad();

    if (context.state === 'suspended') {
      context.resume();
    }

    const humOsc = context.createOscillator();
    const humGain = context.createGain();
    humOsc.type = 'sine';
    humOsc.frequency.value = PENTATONIC_SCALE[0].freq / 8; // Very low C
    humGain.gain.value = 0.04;
    humOsc.connect(humGain);
    humGain.connect(context.destination);
    humOsc.start();

    const bufferSize = context.sampleRate * 4;
    const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
    const output = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5;
    }

    const noiseSource = context.createBufferSource();
    noiseSource.buffer = buffer;
    noiseSource.loop = true;

    const bandpass = context.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 800;
    bandpass.Q.value = 1;

    const noiseGain = context.createGain();
    noiseGain.gain.value = 0.08;

    noiseSource.connect(bandpass);
    bandpass.connect(noiseGain);
    noiseGain.connect(context.destination);
    noiseSource.start();

    ambientSourceRef.current = [humOsc, humGain, noiseSource, bandpass, noiseGain];
  }, [getAudioContext, stopAmbientPad]);

  const startHarmonyPad = useCallback(() => {
    const context = getAudioContext();
    if (!context) return;

    stopAmbientPad();
    
    if (context.state === 'suspended') {
        context.resume();
    }

    const chordNotes = [
        PENTATONIC_SCALE[0], // C
        PENTATONIC_SCALE[2], // E
        PENTATONIC_SCALE[3], // G
    ];

    const pads = chordNotes.flatMap(noteInfo => {
        const osc = context.createOscillator();
        const gain = context.createGain();
        
        osc.type = 'sine';
        osc.frequency.value = noteInfo.freq / 4; // Low octave
        gain.gain.value = 0.02; // Quieter per note

        osc.connect(gain);
        gain.connect(context.destination);
        osc.start();
        
        return [osc, gain];
    });
    
    ambientSourceRef.current = pads;
  }, [getAudioContext, stopAmbientPad]);
  
  useEffect(() => {
    return () => {
      stopAmbientPad();
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close().catch(console.error);
      }
    };
  }, [stopAmbientPad]);

  return { playNote, startCalmPad, startWindPad, startRainPad, startForestPad, stopAmbientPad, startHarmonyPad, getAudioContext };
};