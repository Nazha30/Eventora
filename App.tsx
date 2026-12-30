
import React, { useState, useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './src/app/login';
import SignupScreen from './src/app/signup';
import HomeScreen from './src/app/(tabs)/index';

const Stack = createNativeStackNavigator();

export default function App() {
  const [registeredUser, setRegisteredUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const savedUser = await AsyncStorage.getItem('registeredUser');

        if (savedUser) {
          setRegisteredUser(JSON.parse(savedUser));
        }
      } catch (error) {
        console.log('Error loading account:', error);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const saveUser = async (user: any) => {
    try {
      await AsyncStorage.setItem(
        'registeredUser',
        JSON.stringify(user)
      );

      setRegisteredUser(user);
    } catch (error) {
      console.log('Error saving account:', error);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#7651B5" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login">
          {(props) => (
            <LoginScreen
              {...props}
              registeredUser={registeredUser}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Signup">
          {(props) => (
            <SignupScreen
              {...props}
              onSignup={saveUser}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
