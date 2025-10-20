import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Saudacoes from './Saudacoes';
import SaudacoesNome from './SaudacoesNome';
import Botao from './Botao';
import Perfil from './Perfil';

export default function App() {
  return (
    <Perfil nome='joao' title='botoonn' aoPressionar={alert("wriiiii")} />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
