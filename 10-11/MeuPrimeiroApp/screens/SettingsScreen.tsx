import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import {SettingsScreenProps} from '../interface/NavigationTypes'

export default function SettingsScreen({ navigation }:SettingsScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Config</Text>
      <View style={styles.container2}>
        {/* aqui vao o component SettingItem */}
      </View>
      <Button onPress={() => {}} title="                                                voltar                                                "></Button>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
    height: 854,
    width: 384,
    backgroundColor: "#e4e4e4ff",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 50
    },
    texto:{
        fontSize: 30,
        color: "white",
        backgroundColor: "black",
        padding: 10,
        borderRadius: 10,
        width: 300,
        textAlign: "center"
    },
    container2:{
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "red",
        width: 300,
        height: 650
    }
})