import { Button, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'

export default function Esconder() {
    const [visivel, setVisivel] = useState(false);
    
    let mensagem;

    if(visivel){
        mensagem = <Text>Texto apareceu!</Text>
    }else{
        mensagem = null;
    }

    return (
    <View style={{flex:1}}>
      <Button 
      title= {visivel ? 'Esconder texto' : "Mostrar Texto"}
      onPress={() => setVisivel(!visivel)} ></Button>

      {visivel ? <Text>Text apareceu</Text> : null}




    </View>
  )
}

const styles = StyleSheet.create({})