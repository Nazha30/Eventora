
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';

export default function SignupScreen({ navigation, onSignup }: any) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = () => {
    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert('Missing Details', 'Please fill in all fields.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      Alert.alert('Invalid Email', 'Enter a valid email address.');
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      Alert.alert('Invalid Phone', 'Phone number must contain 10 digits.');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Weak Password', 'Password must contain at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Password Mismatch', 'Passwords do not match.');
      return;
    }

    onSignup({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone,
      password,
    });

    Alert.alert(
      'Registration Successful',
      'Your account has been created! You can now log in.',
      [
        {
          text: 'OK',
          onPress: () => navigation.navigate('Login'),
        },
      ]
    );
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.brandContainer}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoIcon}>✦</Text>
        </View>

        <Text style={styles.logo}>EVENTORA</Text>
        <Text style={styles.tagline}>Discover. Connect. Celebrate.</Text>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.title}>Create Account</Text>

        <Text style={styles.subtitle}>
          Join Eventora and discover unforgettable events.
        </Text>

        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your full name"
          placeholderTextColor="#A49AAF"
          value={fullName}
          onChangeText={setFullName}
        />

        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          placeholderTextColor="#A49AAF"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter 10-digit phone number"
          placeholderTextColor="#A49AAF"
          keyboardType="phone-pad"
          maxLength={10}
          value={phone}
          onChangeText={setPhone}
        />

        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Create a password"
            placeholderTextColor="#A49AAF"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />

          <Pressable onPress={() => setShowPassword(!showPassword)}>
            <Text style={styles.showPassword}>
              {showPassword ? 'Hide' : 'Show'}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.label}>Confirm Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Re-enter your password"
          placeholderTextColor="#A49AAF"
          secureTextEntry={!showPassword}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <Pressable
          style={styles.button}
          onPress={handleSignup}
        >
          <Text style={styles.buttonText}>Create Account</Text>
          <Text style={styles.arrow}>→</Text>
        </Pressable>

        <View style={styles.loginContainer}>
          <Text style={styles.loginText}>Already have an account? </Text>

          <Pressable onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginLink}>Login</Text>
          </Pressable>
        </View>
      </View>

      <Text style={styles.footer}>
        Your next experience starts here.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F4F0FF',
    justifyContent: 'center',
    paddingHorizontal: 25,
    paddingVertical: 30,
  },
  brandContainer: {
    alignItems: 'center',
    marginBottom: 25,
  },
  logoCircle: {
    width: 55,
    height: 55,
    borderRadius: 30,
    backgroundColor: '#7651B5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  logoIcon: {
    color: '#FFFFFF',
    fontSize: 30,
  },
  logo: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#7651B5',
    letterSpacing: 3,
  },
  tagline: {
    color: '#897C9D',
    fontSize: 12,
    marginTop: 6,
  },
  formContainer: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 22,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#302344',
  },
  subtitle: {
    color: '#897F96',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 7,
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#44365A',
    marginBottom: 7,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#F8F6FC',
    borderWidth: 1,
    borderColor: '#EAE4F3',
    padding: 13,
    borderRadius: 12,
    fontSize: 14,
    color: '#302344',
  },
  passwordContainer: {
    backgroundColor: '#F8F6FC',
    borderWidth: 1,
    borderColor: '#EAE4F3',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 13,
    fontSize: 14,
    color: '#302344',
  },
  showPassword: {
    color: '#7651B5',
    fontWeight: 'bold',
    paddingLeft: 8,
  },
  button: {
    backgroundColor: '#7651B5',
    padding: 16,
    borderRadius: 12,
    marginTop: 25,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  arrow: {
    color: '#FFFFFF',
    fontSize: 20,
    marginLeft: 10,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: 22,
  },
  loginText: {
    color: '#897F96',
    fontSize: 13,
  },
  loginLink: {
    color: '#7651B5',
    fontSize: 13,
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    color: '#968AA7',
    fontSize: 12,
    marginTop: 22,
  },
});
