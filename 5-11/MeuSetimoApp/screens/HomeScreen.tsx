import { Button, StyleSheet, Text, View } from 'react-native';
import React from 'react';




export default function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>HomeScreen</Text>
      <Button
        title="Ir para Profile"
        onPress={() => navigation.navigate('Profile')} 
      />
      <Button
        title="Ir para About"
        onPress={() => navigation.navigate('About')} 
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
      flex:1,
      justifyContent:"center",
      alignItems: "center",
  }, 
  text:{
      color:"blue",
      fontSize:18,
      fontWeight:"bold",
  }
})