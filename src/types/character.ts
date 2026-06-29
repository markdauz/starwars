export type RootStackParamList = {
  Characters: undefined;
  CharacterDetail: {
    character: Character;
  };
};
export interface Character {
  name: string;
  height: string;
  mass: string;
  gender: string;
  birth_year: string;
  hair_color: string;
  eye_color: string;
}
