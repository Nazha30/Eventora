
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  Alert,
} from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.logo}>EVENTORA</Text>

      <Text style={styles.title}>Discover Events</Text>
      <Text style={styles.subtitle}>
        Find events that interest you!
      </Text>

      <TextInput
        style={styles.search}
        placeholder="Search for events..."
      />

      <Text style={styles.heading}>Browse Categories</Text>

      <View style={styles.category}>
        <Text style={styles.emoji}>🎵</Text>
        <Text style={styles.categoryName}>
          Music & Entertainment
        </Text>
      </View>

      <View style={styles.category}>
        <Text style={styles.emoji}>🎓</Text>
        <Text style={styles.categoryName}>
          Education & Workshops
        </Text>
      </View>

      <View style={styles.category}>
        <Text style={styles.emoji}>⚽</Text>
        <Text style={styles.categoryName}>Sports</Text>
      </View>

      <View style={styles.category}>
        <Text style={styles.emoji}>🎨</Text>
        <Text style={styles.categoryName}>Art & Culture</Text>
      </View>

      <Text style={styles.heading}>Popular Events</Text>

      <View style={styles.eventCard}>
        <Text style={styles.eventEmoji}>🎤</Text>
        <Text style={styles.eventTitle}>Live Music Night</Text>
        <Text style={styles.details}>📍 Colombo</Text>
        <Text style={styles.details}>📅 February 10, 2027</Text>
        <Pressable
          style={styles.button}
          onPress={() =>
            Alert.alert('Live Music Night', 'Event details coming soon!')
          }
        >
          <Text style={styles.buttonText}>View Event</Text>
        </Pressable>
      </View>

      <View style={styles.eventCard}>
        <Text style={styles.eventEmoji}>💻</Text>
        <Text style={styles.eventTitle}>IT Tech Conference</Text>
        <Text style={styles.details}>📍 Colombo</Text>
        <Text style={styles.details}>📅 February 20, 2027</Text>
        <Pressable
          style={styles.button}
          onPress={() =>
            Alert.alert('IT Tech Conference', 'Event details coming soon!')
          }
        >
          <Text style={styles.buttonText}>View Event</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F0FF',
    padding: 20,
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#7651B5',
    marginTop: 35,
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 25,
  },
  subtitle: {
    color: '#777',
    marginTop: 8,
  },
  search: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginTop: 25,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 28,
    marginBottom: 15,
  },
  category: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
  },
  emoji: {
    fontSize: 25,
    marginRight: 15,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#7651B5',
  },
  eventCard: {
    backgroundColor: '#FFF',
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
  },
  eventEmoji: {
    fontSize: 40,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },
  details: {
    color: '#777',
    marginTop: 8,
  },
  button: {
    backgroundColor: '#7651B5',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});
