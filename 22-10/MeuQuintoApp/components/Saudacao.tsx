import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'

export default function Saudacao() {

    const [tarefas, setTarefas] = useState<String[]>([])

    const [novaTarefa, setNovaTarefa] = useState('')


    const adicionarTarefa = () => {
        if (novaTarefa.trim() === "") return

        setTarefas([...tarefas,novaTarefa])
        setNovaTarefa("")
    }

    
    return (
    <View>
      <Text>Saudacao</Text>
    </View>
  )
}

const styles = StyleSheet.create({})