import { useEffect, useState, ReactNode } from 'react';
import { CharacterContext } from './CharacterContext';
import { fetchCharacters } from '../api/swapi';
import { Character } from '../types/character';
import { getCharacters, saveCharacters } from '../storage/storage';
interface CharacterProviderProps {
  children: ReactNode;
}

export const CharacterProvider = ({ children }: CharacterProviderProps) => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCharacters = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCharacters();
      setCharacters(data);

      await saveCharacters(data);
    } catch {
      const cache = await getCharacters();
      // TEST (no cache and invalid url)
      // const cache: Character[] = [];
      if (cache.length > 0) {
        setCharacters(cache);
        setError('Unable to refresh data.');
      } else {
        setError('Unable to load characters.');
      }
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadCharacters();
  }, []);
  return (
    <CharacterContext.Provider
      value={{ characters, loading, error, loadCharacters }}
    >
      {children}
    </CharacterContext.Provider>
  );
};
