import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'

export default function Foto(props: { source: any, escala: number}){
  const tamanho = props.escala;
  return (
    <View style={[styles.borda, {
      width: tamanho + 15,
      height: tamanho + 15
    }]}>
        <View style={{width: tamanho, height: tamanho}}>
            <Image
            source= {props.source}
            style={{width: tamanho, height: tamanho, borderRadius: 100}}
            />   
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
    borda: {
        width: 116,
        padding: 6,
        borderRadius: 100,
        borderWidth: 2,       
        borderColor: 'gray', 
    }
})