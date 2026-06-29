import AsyncStorage from '@react-native-async-storage/async-storage';
import { Character } from '../types/character';

const STORAGE_KEY = 'STAR_WARS_CHARACTERS';

export const saveCharacters = async (
  characters: Character[],
): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(characters));
  } catch (error) {
    console.error('Failed to save characters', error);
  }
};

export const getCharacters = async (): Promise<Character[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);

    if (!data) {
      return [];
    }

    return JSON.parse(data);
    // TEST (no cache and invalid url)
    // return [];
  } catch (error) {
    console.error('Failed to get characters', error);
    return [];
  }
};

export const clearCharacters = async (): Promise<void> => {
  await AsyncStorage.removeItem(STORAGE_KEY);
};
