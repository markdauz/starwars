import { useLayoutEffect } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';

import { RootStackParamList } from '../types/character';
import { getAvatarColor } from '../utils/avatar';

type Props = NativeStackScreenProps<RootStackParamList, 'CharacterDetail'>;

export default function CharacterDetailScreen({ route, navigation }: Props) {
  const { character } = route.params;

  useLayoutEffect(() => {
    navigation.setOptions({
      title: character.name,
    });
  }, [navigation, character.name]);

  const formatValue = (value: string) => {
    if (!value) return '-';

    const text = value.trim();

    if (text.toLowerCase() === 'n/a' || text.toLowerCase() === 'na') {
      return text.toUpperCase();
    }

    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  const Row = ({
    icon,
    label,
    value,
  }: {
    icon: keyof typeof MaterialCommunityIcons.glyphMap;
    label: string;
    value: string;
  }) => (
    <View style={styles.row}>
      <View style={styles.left}>
        <MaterialCommunityIcons name={icon} size={20} color="#6B7280" />
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text numberOfLines={1} style={styles.value}>
        {formatValue(value)}
      </Text>
    </View>
  );

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={styles.avatarWrapper}>
          <View
            style={[
              styles.avatar,
              {
                backgroundColor: getAvatarColor(character.name),
              },
            ]}
          >
            <Text style={styles.avatarText}>
              {character.name.charAt(0).toUpperCase()}
            </Text>
          </View>
        </View>
        <Text style={styles.name}>{character.name}</Text>
        <Text style={styles.subtitle}>{character.birth_year}</Text>
      </View>
      <View style={styles.card}>
        <Row icon="human" label="Gender" value={character.gender} />
        <Row icon="ruler" label="Height" value={`${character.height} cm`} />
        <Row
          icon="weight-kilogram"
          label="Mass"
          value={`${character.mass} kg`}
        />
        <Row icon="calendar" label="Birth Year" value={character.birth_year} />
        <Row
          icon="content-cut"
          label="Hair Color"
          value={character.hair_color}
        />
        <Row icon="eye" label="Eye Color" value={character.eye_color} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 20,
    paddingVertical: 24,
  },

  header: {
    alignItems: 'center',
    marginBottom: 28,
  },

  avatarWrapper: {
    padding: 6,
    borderRadius: 60,
    backgroundColor: '#FFF',
    marginBottom: 18,

    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 10,
        shadowOffset: {
          width: 0,
          height: 4,
        },
      },
      android: {
        elevation: 4,
      },
    }),
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,

    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#FFF',
    fontSize: 42,
    fontWeight: Platform.OS === 'ios' ? '700' : 'bold',
  },

  name: {
    fontSize: 28,
    fontWeight: Platform.OS === 'ios' ? '700' : 'bold',
    color: '#111827',
  },

  subtitle: {
    marginTop: 6,
    fontSize: 15,
    color: '#6B7280',
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    overflow: 'hidden',

    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 10,
        shadowOffset: {
          width: 0,
          height: 4,
        },
      },
      android: {
        elevation: 4,
      },
    }),
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    paddingHorizontal: 20,
    paddingVertical: 18,

    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
  },

  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  label: {
    marginLeft: 12,
    color: '#6B7280',
    fontSize: 15,
  },

  value: {
    maxWidth: '50%',
    textAlign: 'right',

    color: '#111827',
    fontSize: 15,
    fontWeight: '600',
  },
});
