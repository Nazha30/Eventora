
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  Alert,
  Switch,
} from 'react-native';

export default function HomeScreen({ navigation }: any) {
  const [notifications, setNotifications] = useState(true);
  const [search, setSearch] = useState('');

  const events = [
    {
      name: 'Live Music Night',
      location: 'Colombo',
      date: 'February 10, 2027',
      emoji: '🎤',
      category: 'Music & Entertainment',
    },
    {
      name: 'IT Tech Conference',
      location: 'Colombo',
      date: 'February 20, 2027',
      emoji: '💻',
      category: 'Education & Workshops',
    },
  ];

  const categories = [
    { name: 'Music & Entertainment', emoji: '🎵' },
    { name: 'Education & Workshops', emoji: '🎓' },
    { name: 'Sports', emoji: '⚽' },
    { name: 'Art & Culture', emoji: '🎨' },
  ];

  const filteredEvents = events.filter(event =>
    event.name.toLowerCase().includes(search.toLowerCase())
  );

  const showEventDetails = (eventName: string) => {
    const selectedEvent = events.find(
      event => event.name === eventName
    );

    if (selectedEvent) {
      Alert.alert(
        selectedEvent.name,
        `Location: ${selectedEvent.location}\nDate: ${selectedEvent.date}\nCategory: ${selectedEvent.category}\n\nMore information will be available soon!`
      );
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          onPress: () => navigation.replace('Login'),
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >

      {/* Header */}

      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>EVENTORA ✦</Text>
          <Text style={styles.headerSubtitle}>
            Smart Event & Crowd Management
          </Text>
        </View>

        <View style={styles.profileCircle}>
          <Text style={styles.profileIcon}>E</Text>
        </View>
      </View>

      {/* Welcome Section */}

      <View style={styles.welcomeCard}>
        <Text style={styles.welcomeSmall}>WELCOME TO EVENTORA</Text>

        <Text style={styles.title}>
          Discover Your Next Experience!
        </Text>

        <Text style={styles.subtitle}>
          Explore exciting events, connect with people
          and create unforgettable memories.
        </Text>

        <Text style={styles.welcomeEmoji}>🎉</Text>
      </View>

      {/* Search */}

      <Text style={styles.heading}>Find Your Event</Text>

      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>⌕</Text>

        <TextInput
          style={styles.search}
          placeholder="Search events..."
          placeholderTextColor="#A49AAF"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Categories */}

      <View style={styles.sectionHeader}>
        <Text style={styles.heading}>Explore Categories</Text>
        <Text style={styles.smallText}>4 Categories</Text>
      </View>

      <View style={styles.categoryGrid}>
        {categories.map((category, index) => (
          <View style={styles.categoryCard} key={index}>
            <Text style={styles.categoryEmoji}>
              {category.emoji}
            </Text>

            <Text style={styles.categoryName}>
              {category.name}
            </Text>
          </View>
        ))}
      </View>

      {/* Events */}

      <View style={styles.sectionHeader}>
        <Text style={styles.heading}>Upcoming Events</Text>
        <Text style={styles.smallText}>
          {filteredEvents.length} Events
        </Text>
      </View>

      {filteredEvents.length > 0 ? (
        filteredEvents.map((event, index) => (
          <View style={styles.eventCard} key={index}>

            <View style={styles.eventTop}>
              <View style={styles.eventIconBox}>
                <Text style={styles.eventEmoji}>
                  {event.emoji}
                </Text>
              </View>

              <View style={styles.eventInfo}>
                <Text style={styles.eventTitle}>
                  {event.name}
                </Text>

                <Text style={styles.eventCategory}>
                  {event.category}
                </Text>
              </View>
            </View>

            <View style={styles.eventDivider} />

            <Text style={styles.details}>
              📍 {event.location}
            </Text>

            <Text style={styles.details}>
              📅 {event.date}
            </Text>

            <Pressable
              style={styles.button}
              onPress={() => showEventDetails(event.name)}
            >
              <Text style={styles.buttonText}>
                View Event Details →
              </Text>
            </Pressable>

          </View>
        ))
      ) : (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyEmoji}>🔍</Text>
          <Text style={styles.noResults}>
            No events found.
          </Text>
          <Text style={styles.emptySubtitle}>
            Try searching for another event.
          </Text>
        </View>
      )}

      {/* Notifications */}

      <View style={styles.notificationCard}>
        <View style={styles.notificationIcon}>
          <Text style={styles.notificationEmoji}>🔔</Text>
        </View>

        <View style={styles.notificationText}>
          <Text style={styles.notificationTitle}>
            Event Notifications
          </Text>

          <Text style={styles.details}>
            Receive event updates
          </Text>
        </View>

        <Switch
          value={notifications}
          onValueChange={setNotifications}
          trackColor={{
            false: '#CCCCCC',
            true: '#B9A1E5',
          }}
          thumbColor={
            notifications ? '#7651B5' : '#FFFFFF'
          }
        />
      </View>

      {/* Logout */}

      <Pressable
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Text style={styles.logoutText}>
          Logout
        </Text>
      </Pressable>

      <Text style={styles.footer}>
        EVENTORA • Discover. Connect. Celebrate.
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F0FF',
  },

  content: {
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 40,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },

  logo: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#7651B5',
    letterSpacing: 1,
  },

  headerSubtitle: {
    fontSize: 11,
    color: '#897F96',
    marginTop: 4,
  },

  profileCircle: {
    width: 43,
    height: 43,
    borderRadius: 25,
    backgroundColor: '#7651B5',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileIcon: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  welcomeCard: {
    backgroundColor: '#7651B5',
    padding: 23,
    borderRadius: 20,
    marginBottom: 12,
  },

  welcomeSmall: {
    color: '#E8DFF7',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 12,
    lineHeight: 33,
  },

  subtitle: {
    color: '#F0EAFB',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 10,
  },

  welcomeEmoji: {
    fontSize: 32,
    marginTop: 12,
  },

  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#302344',
    marginTop: 25,
    marginBottom: 14,
  },

  searchContainer: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 13,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#EAE4F3',
  },

  searchIcon: {
    fontSize: 25,
    color: '#7651B5',
    marginRight: 10,
  },

  search: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 14,
    color: '#302344',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  smallText: {
    color: '#897F96',
    fontSize: 12,
  },

  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  categoryCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    minHeight: 105,
    justifyContent: 'center',
  },

  categoryEmoji: {
    fontSize: 25,
    marginBottom: 9,
  },

  categoryName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#44365A',
  },

  eventCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 16,
    marginBottom: 15,
  },

  eventTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  eventIconBox: {
    width: 52,
    height: 52,
    borderRadius: 13,
    backgroundColor: '#F4F0FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },

  eventEmoji: {
    fontSize: 27,
  },

  eventInfo: {
    flex: 1,
  },

  eventTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#302344',
  },

  eventCategory: {
    fontSize: 11,
    color: '#897F96',
    marginTop: 5,
  },

  eventDivider: {
    height: 1,
    backgroundColor: '#EEEAF4',
    marginVertical: 14,
  },

  details: {
    color: '#777080',
    fontSize: 12,
    marginTop: 6,
  },

  button: {
    backgroundColor: '#7651B5',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 16,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },

  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
  },

  emptyEmoji: {
    fontSize: 30,
  },

  noResults: {
    color: '#44365A',
    fontWeight: 'bold',
    marginTop: 10,
  },

  emptySubtitle: {
    color: '#897F96',
    fontSize: 12,
    marginTop: 5,
  },

  notificationCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginTop: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },

  notificationIcon: {
    width: 42,
    height: 42,
    backgroundColor: '#F4F0FF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  notificationEmoji: {
    fontSize: 20,
  },

  notificationText: {
    flex: 1,
  },

  notificationTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#44365A',
  },

  logoutButton: {
    backgroundColor: '#E8DFF7',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },

  logoutText: {
    color: '#7651B5',
    fontWeight: 'bold',
    fontSize: 15,
  },

  footer: {
    textAlign: 'center',
    color: '#968AA7',
    fontSize: 11,
    marginTop: 25,
  },
});
