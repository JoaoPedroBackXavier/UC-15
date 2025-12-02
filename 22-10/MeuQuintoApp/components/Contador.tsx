import { Button, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'

export default function Contador() {


    // Declaramos o estado 'contador', a funcao set contador que o altera
    // O estado inicial, ou seja, o valor inicial, é '0'
    const [contador, setContador] = useState<number>(0)

  return (
    <View style={{flex:1}}>
      <Text>Contador: {contador}</Text>
      <Button 
      title="Clique" 
      onPress={() => setContador(contador + 1)}></Button>
      
    </View>
  )
}

const styles = StyleSheet.create({})