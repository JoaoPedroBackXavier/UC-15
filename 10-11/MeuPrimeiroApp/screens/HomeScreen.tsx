import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import UserCard from '../components/UserCard'
import {HomeScreenProps} from '../interface/NavigationTypes'

export default function HomeScreen({ navigation }: HomeScreenProps) {
  return (
    <View style={styles.container}>
      <UserCard name="William Bonner" description="Eu sou William um grande reporter mundialmente conhecido" image={require("./../assets/Willem.webp")} />
      <View style={styles.buttonContainer}>
        <Button 
            title="editProfile" 
            onPress={() => navigation.navigate('EditProfile')}
        />
        <Button 
            title="config" 
            onPress={() => navigation.navigate('Settings')}
        /> 
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        height: 854,
        width: 384,
        backgroundColor: "#d1d1d1ff",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 50
    },
    buttonContainer:{
        flexDirection:"row",
        width: 384,
        gap: 50,
        justifyContent: "center"

    }
})