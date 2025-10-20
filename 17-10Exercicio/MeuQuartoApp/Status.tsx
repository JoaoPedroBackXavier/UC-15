import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Status(props:{numero:number, titulo:string}) {
  return (
    <View style={{flex: 1, flexDirection: "column", justifyContent:"center" ,alignItems:"center"}}>
      <Text style={{ fontWeight: 'bold', fontSize: 20,  }}>
        {props.numero}
      </Text>
      <Text style={{fontSize: 11}} >
        {props.titulo}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: -1,
        flexDirection: "column"
    }
})