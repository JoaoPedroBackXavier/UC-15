import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Foto from './Foto'

export default function FotoComNome(props: { source: any, escala: number, nome: string}) {
  return (
    <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center"}}>
      <Foto source={props.source} escala={props.escala}/>
      <Text style={{letterSpacing: 3}} >{props.nome}</Text>
    </View>
  )
}

const styles = StyleSheet.create({})