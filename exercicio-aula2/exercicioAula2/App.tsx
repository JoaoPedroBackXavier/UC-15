import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Image, StyleSheet, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function App() {
  return (
    <LinearGradient
      style={styles.gradient}
      colors={['#164b63ff', '#3340b9ff']}
    >
      <Image
        source={require('./assets/logo.webp')}
        style={styles.logo}
      />

      <TextInput style={styles.input} placeholder='email' />

      <StatusBar style="light" />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 100
  },
  logo: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
  input:{
    width: 200,
    height: 40,
    backgroundColor: 'white'
  },
});