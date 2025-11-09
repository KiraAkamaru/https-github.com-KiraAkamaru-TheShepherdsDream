import { Note, NoteInfo } from './types';

export const PENTATONIC_SCALE: NoteInfo[] = [
  { name: 'C', freq: 261.63 },
  { name: 'D', freq: 293.66 },
  { name: 'E', freq: 329.63 },
  { name: 'G', freq: 392.00 },
  { name: 'A', freq: 440.00 },
];

export const SHEEP_PAD_POSITIONS = [
  'bottom-[20%] left-[5%]',    // C
  'top-[25%] left-[22%]',   // D
  'top-[5%] left-1/2 -translate-x-1/2',  // E
  'top-[25%] right-[22%]',  // G
  'bottom-[20%] right-[5%]',   // A
];

export const RECORDING_DURATION_MS = 8000;
export const HARMONY_INTERVAL_MS = 2500;

// A selection of consonant chords that fit the C-major pentatonic scale
export const HARMONY_CHORDS: Note[][] = [
  ['C', 'E', 'G'],      // C Major
  ['A', 'C', 'E'],      // A Minor
  ['G', 'C', 'D'],      // Gsus4-like
  ['E', 'G', 'A'],      // Em with an added A
  ['D', 'G', 'A'],      // A nice open Dsus4-like chord
];
