
export type Note = 'C' | 'D' | 'E' | 'G' | 'A';

export interface NoteInfo {
  name: Note;
  freq: number;
}

export interface RecordedEvent {
  note: Note;
  time: number;
}

export type AmbientMode = 'calm' | 'wind' | 'rain' | 'forest' | 'off';