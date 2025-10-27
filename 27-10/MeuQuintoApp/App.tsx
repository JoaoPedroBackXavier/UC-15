import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, Alert, Button } from 'react-native';

export default function App() {

  const [tarefas, setTarefas] = useState([]);
  const [atualizacao, setAtualizacao] = useState(true);

  useEffect(() => {
    const buscarTarefas = async () => {
      if (!atualizacao) return;
      try {
        const resposta = await fetch('https://jsonplaceholder.typicode.com/todos');
        const dados = await resposta.json();
        setTarefas(dados.filter(item => item.completed === false));
        console.log("lista atualizada");
      } catch (erro) {
        console.error('Erro ao buscar tarefas:', erro);
      }
    };

    buscarTarefas();

    if (!atualizacao) return;
    const intervalo = setInterval(buscarTarefas, 10000);
    return () => clearInterval(intervalo);
  }, [atualizacao]);

  useEffect(() => {
    if (tarefas.length > 0) {
      Alert.alert('Nova tarefa disponível!');
    }
  }, [tarefas.length]);

  const renderTarefa = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.titulo}>{item.title}</Text>
      <Text style={[styles.status, item.completed ? styles.concluida : styles.pendente]}>
        {item.completed ? 'Concluída ' : 'Pendente '}
      </Text>
    </View>
  );

  const Separador = () => <View style={styles.separador} />;

  return (
    <View style={styles.container}>
      <Button title={atualizacao ? "Parar atualização" : "Retomar atualização"} onPress={() => setAtualizacao(!atualizacao)} />
      <Text style={styles.title}>Lista de Tarefas</Text>

      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderTarefa}
        ItemSeparatorComponent={Separador}
        showsVerticalScrollIndicator={false}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
    padding: 16,
    paddingTop: 60,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  item: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  titulo: {
    fontSize: 16,
    fontWeight: '500',
    color: '#222',
    marginBottom: 4,
  },
  status: {
    fontSize: 14,
  },
  concluida: {
    color: 'green',
  },
  pendente: {
    color: 'red',
  },
  separador: {
    height: 10,
  },
});
