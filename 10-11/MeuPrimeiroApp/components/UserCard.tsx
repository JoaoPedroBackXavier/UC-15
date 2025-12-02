import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function UserCard(props:{name:String, image: any, description: String}) {
  return (
    <View style = {styles.container}>
      <Image style={styles.perfil} source={props.image} />
      <Text style={styles.name}>{props.name}</Text>
      <Text style={styles.description}>{props.description}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        width: 150, 
        height: 200, 
        backgroundColor: "#ecececff", 
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        gap: 20
        },
    perfil:{
        borderRadius: 100,
        height: 75,
        width: 75
    },
    name:{
        fontSize: 20,
        textAlign: "center"
    },
    description:{
        fontSize: 10,
        textAlign: "center"
    }

})