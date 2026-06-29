import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CharacterDetailScreen from '../screens/CharacterDetailScreen';
import CharacterListScreen from '../screens/CharacterListScreen';
import { RootStackParamList } from '../types/character';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShadowVisible: false,
        headerTitleStyle: {
          fontWeight: '700',
          fontSize: 20,
        },
        headerTintColor: '#111827',
        headerStyle: {
          backgroundColor: '#F5F7FB',
        },
      }}
    >
      <Stack.Screen name="Characters" component={CharacterListScreen} />
      <Stack.Screen name="CharacterDetail" component={CharacterDetailScreen} />
    </Stack.Navigator>
  );
}
