import { createContext } from 'react';
import { Character } from '../types/character';

export interface CharacterContextType {
  characters: Character[];
  loading: boolean;
  error: string | null;
  loadCharacters: () => Promise<void>;
}

export const CharacterContext = createContext<CharacterContextType | undefined>(
  undefined,
);
