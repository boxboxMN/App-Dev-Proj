import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet, ImageBackground, SafeAreaView } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    // Example validation
    if (!email || !username || password.length < 6) {
      setError('Please fill in all fields correctly.');
    } else {
      setError('');
      console.log('Logging in with:', { email, username, password });
      // Add your authentication logic here
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ImageBackground
        source={require('./assets/0.png')} // Set your background image here
        style={styles.background}
      >
        <View style={styles.container}>
          <Text style={styles.title}>Hey there, fella!</Text>
          <Text style={styles.title1}>Let’s create a moment of stillness.</Text>

          <View style={styles.inputContainer}>
            <AntDesign name="mail" size={24} color="#5b1879" style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
          </View>

          <View style={styles.inputContainer}>
            <AntDesign name="user" size={24} color="#5b1879" />
            <TextInput
              style={styles.input}
              placeholder="Username"
              value={username}
              onChangeText={setUsername}
            />
          </View>

          <View style={styles.inputContainer}>
            <MaterialIcons name="password" size={24} color="#5b1879" />
            <TextInput
              style={styles.input}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}
          <Button title="Login" onPress={handleLogin} color="#5b1879" />
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
     marginTop: 37,
    paddingTop: 20,
  },
  container: {
    width: '90%',
    backgroundColor: '#fff2fc',
    borderRadius: 10,
    padding: 65,
    elevation: 5,
    marginTop: 250,
    borderColor: '#5b1879',
    borderWidth: 4,
  },
  title: {
    fontSize: 20,
    textAlign: 'center',
    fontFamily: 'monospace',
  },
  title1: {
    fontSize: 13,
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#5b1879',
    borderWidth: 2,
    borderRadius: 5,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  input: {
    height: 50,
    flex: 1,
    paddingHorizontal: 10,
  },
  icon: {
    marginRight: 10,
  },
  error: {
    color: 'red',
    marginBottom: 10,
  },
});

export default LoginScreen;
