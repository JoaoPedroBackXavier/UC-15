import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Saudacoes from './Saudacoes'
import SaudacoesNome from './SaudacoesNome'
import Botao from './Botao'

export default function Perfil(props: {nome:string, title:string, aoPressionar:() => void}) {
  return (
    <View>
        <Saudacoes/>
        <SaudacoesNome nome={props.nome}/>
        <Botao title={props.title} aoPressionar={props.aoPressionar} /> 
    </View>
    
  )
}

const styles = StyleSheet.create({})