import React, { useState, useEffect } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import * as Notifications from 'expo-notifications';

// Configura como a notificação aparece
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [nome, setNome] = useState("");
  const [segundos, setSegundos] = useState("");

  // Pede permissão para enviar notificações
  useEffect(() => {
    (async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== "granted") {
        alert("Permissão de notificação negada!");
      }
    })();
  }, []);

  async function agendar() {
    if (!nome || !segundos) {
      alert("Preencha o nome e os segundos!");
      return;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "⏰ ALARME",
        body: nome,
        sound: true,
      },
      trigger: {
        seconds: Number(segundos),
      },
    });

    alert("Alarme agendado!");
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder='Digite o nome do alarme'
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        placeholder='Digite quantos segundos para ativar'
        style={styles.input}
        keyboardType='numeric'
        value={segundos}
        onChangeText={setSegundos}
      />

      <Button title='Agendar Notificação' onPress={agendar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    padding: 50,
  },
  input: {
    width: 350,
    borderWidth: 2,
    borderColor: "#d8d8d8",
    borderRadius: 10,
    height: 40,
    paddingHorizontal: 10,
  },
});
