
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  Alert,
} from 'react-native';

export default function LoginScreen({ navigation, registeredUser }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email.trim() || !password) {
      Alert.alert(
        'Missing Details',
        'Please enter your email and password.'
      );
      return;
    }

    const enteredEmail = email.trim().toLowerCase();

    if (!registeredUser) {
      Alert.alert(
        'Account Not Found',
        'Please create an account before logging in.'
      );
      return;
    }

    if (
      enteredEmail !== registeredUser.email ||
      password !== registeredUser.password
    ) {
      Alert.alert(
        'Login Failed',
        'Incorrect email or password. Please try again.'
      );
      return;
    }

    Alert.alert(
      'Login Successful',
      `Welcome to Eventora, ${registeredUser.fullName}!`,
      [
        {
          text: 'Continue',
          onPress: () => navigation.replace('Home'),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>EVENTORA</Text>

      <Text style={styles.title}>Welcome Back!</Text>

      <Text style={styles.subtitle}>Login to continue</Text>

      <TextInput
        style={styles.input}
        placeholder="Email Address"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Pressable style={styles.forgot}>
        <Text style={styles.link}>Forgot Password?</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate('Signup')}>
        <Text style={styles.link}>
          Don't have an account? Sign Up
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F0FF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#7651B5',
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    marginTop: 10,
    marginBottom: 25,
    color: '#777',
  },
  input: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    marginTop: 15,
  },
  forgot: {
    alignSelf: 'flex-end',
    marginTop: 15,
  },
  button: {
    backgroundColor: '#7651B5',
    padding: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  link: {
    color: '#7651B5',
    marginTop: 25,
  },
});
