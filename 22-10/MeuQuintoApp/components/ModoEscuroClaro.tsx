import { Switch, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'

export default function ModoEscuroClaro() {

    const [ ativo, setAtivo] = useState<boolean>(false)

    const fundo = ativo ? '#333':'#'
    const corTexto = ativo ? '':''

  return (
    <View style={[styles.container, {backgroundColor: fundo}]}>
      <Text style={[ styles.title, {color: corTexto} ]}>Modo {ativo ? 'Escuro':'claro'}</Text>

        <Switch
            value={ativo}
            onValueChange={setAtivo}
            trackColor={{false:'#ccc', true:'#666'}}
            thumbColor={ativo ? '#fff':'#333'}
        />  

        <Text style={[styles.switch, { color: corTexto}]}>{ativo ? 'ativado':"desativado"}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
    },
    title:{
        fontSize: 24,
        fontWeight: 'bold',
        paddingBottom: 20
    },
    switch: {
        fontSize: 18
    }
})