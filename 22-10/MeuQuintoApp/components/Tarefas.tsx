import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { FlatList } from 'react-native/types_generated/index'

export default function Tarefas() {
    const [tarefas, setTarefas] = useState<String[]>([])

    const [novaTarefa, setNovaTarefa] = useState('')


    const adicionarTarefa = () => {
        if (novaTarefa.trim() === "") return

        setTarefas([...tarefas,novaTarefa])
        setNovaTarefa("")
    }

  return (
    <View style={styles.container}>
      <TextInput
      style = {style.input}
      placeholder='Digite uma tarefa'
      value={novaTarefa}
      onChangeText={setNovaTarefa}
      />

      <Button
      title='Adicionar tarefa'
      onPress={adicionarTarefa}
      />

      <FlatList



        // "dara" é a lisra de itens que io flatlisr vai renderezart
        // aqui esramos passando a variavel " ratefas", qur deve é nosso arrat de sterinfsd comn sd tarefas
        data={tarefas}

        // keuextractpr def9me i,a cjabe imoca para cada item da lisatra, oara inderifica-los 
        // é importante para que o react daiva odenrticfoacar cada irtem poara dfiferemncoalod e redsiaofa
        // aqui uda,s p omdoce dp item, no array e convertemos para sre9inf ( ele obriga ser uma string).
        keyExtrator={(item,index) => index.toString()}

        // render utem fefine como cada itrem da lisata sera exc9obodo
        // recebe um obketo que contem "item" (o valor real) e index posicao do item na kustra
        renderItem={({item,index} => (
            // aqui definimpos o que sera mostrando para cada item,
            // ceiamos uim componente <text> que mostra o indice + 1 e o conteudo do item
            <Text>
                {index + 1. {item}}
            </Text>
        ))}
      />
    </View>
  )
}

const styles = StyleSheet.create({})