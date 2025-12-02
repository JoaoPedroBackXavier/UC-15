import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import salvarDados from './services/salvarDados'
import lerDados from './services/lerDados';

export default function App() {
  const [idade, setIdade] = useState("")
  const [nome, setNome] = useState("")
  const [idadeLida, setIdadeLida] = useState("")
  const [nomeLido, setNomeLido] = useState("")

  const inserirDados = async () => {
    const usuario = await lerDados()
    setIdadeLida(usuario.idade);
    setNomeLido(usuario.nome);      
  }

  useEffect(() => {
    inserirDados();
  }, [])

  return (
    <View style={styles.container}>
      <TextInput onChangeText={(text) => {setNome(text)}} placeholder='insira nome' style={{borderRadius:10, width:260, height:50, borderWidth:2}}/>
      <TextInput onChangeText={(text) => {setIdade(text)}} placeholder='insira idade' style={{borderRadius:10, width:260, height:50, borderWidth:2}}/>
      <Button onPress={() => {salvarDados({idade, nome}),inserirDados()}} title="carregar dados"/>
      <Text>{"nome: " + nomeLido}</Text>
      <Text>{"idade: " + idadeLida}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 50
  },
});
