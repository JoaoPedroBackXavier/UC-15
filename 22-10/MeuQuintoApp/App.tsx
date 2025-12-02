import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Contador from './components/Contador';
import Esconder from './components/Esconder';
import Saudacao from './components/Saudacao';
import ModoEscuroClaro from './components/ModoEscuroClaro';

export default function App() {
  return (
    <View style={styles.container}>
      <Contador></Contador>
      <Esconder></Esconder>
      <Saudacao></Saudacao>
      <ModoEscuroClaro></ModoEscuroClaro>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
