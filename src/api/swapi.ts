import axios from 'axios';
import { Character } from '../types/character';

const BASE_URL = 'https://swapi.info/api';
// TEST (invalid url)
// const BASE_URL = 'https://swapi.info/apis';
export const fetchCharacters = async (): Promise<Character[]> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const response = await axios.get<Character[]>(`${BASE_URL}/people`);
  return response.data;
};
