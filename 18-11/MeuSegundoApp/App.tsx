import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import Alarme from './interfaces/alarme';

export default function App() {
  const [alarmes, setAlarmes] = useState<Alarme[]>([])


  return (
    <View style={styles.container}>
      <TextInput style={{borderWidth:2, borderRadius: 10, width: 300}} placeholder='nome do alarme'></TextInput>
      <TextInput style={{borderWidth:2, borderRadius: 10, width: 300}} placeholder='tempo para ativação'></TextInput>
      <Button title="agendar"/>
      <FlatList
        data={alarmes}
        keyExtractor={(item:Alarme) => item.id}
        renderItem={({ item }) => (
          <Text style={{ fontSize: 20, padding: 10 }}>
            {item.nome}
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 30
  },
});
