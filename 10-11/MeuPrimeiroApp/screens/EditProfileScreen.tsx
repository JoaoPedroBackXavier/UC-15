import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import UserCard from '../components/UserCard'
import {ProfileScreenProps} from '../interface/NavigationTypes'

export default function EditProfileScreen({navigation}: ProfileScreenProps) {
  return (
    <View style={styles.container}>
        <View style={styles.container2}>
            <View style={styles.container3}>
                <View style={styles.container4}>
                    <Text style={{fontSize: 24}}>nome:</Text>
                    <View style={{width:200,height:1,backgroundColor:"gray",marginLeft: 7}}></View>
                    <Text style={{fontSize: 24}}>William Bonner</Text>
                </View>
                <View style={styles.container4}>
                    <Text style={{fontSize: 24}}>data de nascimento:</Text>
                    <View style={{width:200,height:1,backgroundColor:"gray",marginLeft: 7}}></View>
                    <Text style={{fontSize: 24}}>16/11/1963</Text>
                </View>
                <Button title="editar"></Button>
            </View>
            <UserCard name="William Bonner" description="Eu sou William um grande reporter mundialmente conhecido" image={require("./../assets/Willem.webp")} />
        </View>
        <Button onPress={() => {navigation.navigate('Home')}} title="                                                voltar                                                "></Button>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        height: 854,
        width: 384,
        backgroundColor: "#bdbdbdff",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 50
    },
    container2:{
        height: 400,
        width: 384,
        flexDirection: "row",
        justifyContent: "space-between",        
    },
    container3:{
        justifyContent: "space-between",
        width: 220
    },
    container4:{
        backgroundColor: "#f3f3f3",
        borderRadius: 3,
    }
})