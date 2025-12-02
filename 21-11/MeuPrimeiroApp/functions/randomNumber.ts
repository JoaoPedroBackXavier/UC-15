import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function randomNumber() {
    // n recebe um numero aleatorio entre 0 e 1
    const n = Math.random();

    // n2 recebe um numero entre 0 e 100 e arredonda porque n tem muitas casas depois da virgula
    const n2 = Math.floor(n*100) 
    return (n2)
}