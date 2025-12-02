import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import randomNumber from './functions/randomNumber';

export default function App() {
  const numeroAleatorio = useRef(randomNumber());
  const tentativas = useRef(10);

  // input continua sendo useRef (como você queria)
  const input = useRef("");

  // mensagem precisa ser state para atualizar na tela
  const [mensagem, setMensagem] = useState("");

  function handlePress() {
    const n1 = Number(input.current);
    const n2 = numeroAleatorio.current;

    if (!n1 && n1 !== 0) {
      setMensagem("Digite um número antes!");
      return;
    }

    tentativas.current -= 1;

    if (tentativas.current < 0) {
      setMensagem(`Acabaram as tentativas!\nO número era: ${n2}`);
      return;
    }

    if (n1 === n2) {
      setMensagem(`Acertou!\nO número era: ${n2}`);
      return;
    }

    let dica = n1 > n2 ? "O número secreto é menor" : "O número secreto é maior";

    setMensagem(
      `Errou!\n${dica}\nTentativas restantes: ${tentativas.current}`
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        onChangeText={(e) => (input.current = e)}
        style={{ borderWidth: 2, width: 300, borderRadius: 5, padding: 8 }}
        placeholder="Digite um número de 0 a 100"
      />

      <Button title="Tentar" onPress={handlePress} />

      <Text style={{ fontSize: 20, textAlign: "center" }}>
        {mensagem}
      </Text>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    padding: 20,
  },
});
