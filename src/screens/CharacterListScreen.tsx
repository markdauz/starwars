import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  Platform,
  RefreshControl,
} from 'react-native';
import { useCharacters } from '../hooks/useCharacters';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { getAvatarColor } from '../utils/avatar';
import { RootStackParamList } from '../types/character';

type Props = NativeStackScreenProps<RootStackParamList, 'Characters'>;

const CharacterListScreen = ({ navigation }: Props) => {
  const { characters, loading, error, loadCharacters } = useCharacters();

  const formatGender = (gender: string) => {
    if (!gender) return '';

    const value = gender.trim();

    if (value.toLowerCase() === 'n/a' || value.toLowerCase() === 'na') {
      return value.toUpperCase();
    }

    return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <StatusBar style="dark" />
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loading}>Loading characters...</Text>
      </SafeAreaView>
    );
  }

  if (error && characters.length === 0) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.errorTitle}>Oops!</Text>
        <Text style={styles.errorMessage}>{error}</Text>
        <Pressable style={styles.retryButton} onPress={loadCharacters}>
          <Text style={styles.retryText}>Try Again</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title}>Star Wars</Text>
        <Text style={styles.subtitle}>Explore your favorite characters</Text>
      </View>

      {error && characters.length > 0 && (
        <View style={styles.errorBanner}>
          <MaterialCommunityIcons
            name="cloud-off-outline"
            size={20}
            color="#B45309"
          />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.errorBannerTitle}>{error}</Text>
            <Text style={styles.errorBannerSubtitle}>
              Showing previously cached data.
            </Text>
          </View>
        </View>
      )}
      <FlatList
        data={characters}
        keyExtractor={(item) => item.name}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={loadCharacters}
            tintColor="#2563EB"
            colors={['#2563EB']}
          />
        }
        renderItem={({ item }) => (
          <Pressable
            android_ripple={{ color: '#E5E7EB' }}
            style={({ pressed }) => [
              styles.card,
              Platform.OS === 'ios' && pressed && { opacity: 0.85 },
            ]}
            onPress={() =>
              navigation.navigate('CharacterDetail', {
                character: item,
              })
            }
          >
            <View
              style={[
                styles.avatar,
                { backgroundColor: getAvatarColor(item.name) },
              ]}
            >
              <Text style={styles.avatarText}>
                {item.name.charAt(0).toUpperCase()}
              </Text>
            </View>

            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>
                {formatGender(item.gender)} • {item.birth_year}
              </Text>
              <Text style={styles.meta}>Height {item.height} cm</Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={24}
              color="#9CA3AF"
            />
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
};

export default CharacterListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 12 : 6,
    paddingBottom: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: Platform.OS === 'ios' ? '700' : 'bold',
    color: '#111827',
  },

  subtitle: {
    marginTop: 4,
    color: '#6B7280',
    fontSize: 15,
  },

  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,

    flexDirection: 'row',
    alignItems: 'center',

    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowOffset: {
          width: 0,
          height: 5,
        },
      },
      android: {
        elevation: 4,
      },
    }),
  },

  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },

  info: {
    flex: 1,
    marginLeft: 16,
  },

  name: {
    fontSize: 18,
    fontWeight: Platform.OS === 'ios' ? '700' : 'bold',
    color: '#111827',
  },

  meta: {
    marginTop: 4,
    fontSize: 14,
    color: '#6B7280',
  },

  chevron: {
    fontSize: 26,
    color: '#9CA3AF',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },

  loading: {
    marginTop: 16,
    color: '#6B7280',
  },

  errorTitle: {
    fontSize: 26,
    fontWeight: '700',
  },

  errorMessage: {
    marginTop: 10,
    color: '#6B7280',
    textAlign: 'center',
  },

  retryButton: {
    marginTop: 24,
    minWidth: 180,

    alignItems: 'center',

    backgroundColor: '#2563EB',

    paddingVertical: 14,
    borderRadius: 12,
  },

  retryText: {
    color: '#fff',
    fontWeight: '700',
  },

  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',

    marginHorizontal: 16,
    marginBottom: 12,

    padding: 14,

    borderRadius: 14,

    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
  },

  errorBannerText: {
    flex: 1,
    marginLeft: 10,

    color: '#B91C1C',
    fontSize: 14,
    fontWeight: '600',
  },
  errorBannerTitle: {
    color: '#92400E',
    fontSize: 14,
    fontWeight: '700',
  },

  errorBannerSubtitle: {
    marginTop: 2,
    color: '#92400E',
    fontSize: 13,
  },
});
