import RootNavigator from './src/navigation/RootNavigator';
import { NavigationContainer } from '@react-navigation/native';
import { CharacterProvider } from './src/context/CharacterProvider';

export default function App() {
  return (
    <NavigationContainer>
      <CharacterProvider>
        <RootNavigator />
      </CharacterProvider>
    </NavigationContainer>
  );
}
