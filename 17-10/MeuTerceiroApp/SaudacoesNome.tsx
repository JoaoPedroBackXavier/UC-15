import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function SaudacoesNome(props: { nome: string }) {
  return (
      <Text>Olá {props.nome}</Text>
  )
}

const styles = StyleSheet.create({})