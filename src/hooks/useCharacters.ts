import { useContext } from 'react';
import {
  CharacterContext,
  CharacterContextType,
} from '../context/CharacterContext';

export const useCharacters = (): CharacterContextType => {
  const context = useContext(CharacterContext);

  if (!context) {
    throw new Error('useCharacters must be used within CharacterProvider');
  }

  return context;
};
