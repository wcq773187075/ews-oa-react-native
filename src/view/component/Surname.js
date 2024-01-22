import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Surname(name) {
    const getSurname = (str) => {
        let surname = str.substring(0, 1)
        return surname
    }
    return (
        <View style={styles.surname}>
           <Text>{name}</Text>
           { name ? <Text>{getSurname(name)}</Text> :<Text></Text> }

        </View>
    )
}

const styles = StyleSheet.create({
    surname: {
        width: 30,
        height: 30,
        lineHeight: 30,
        backgroundColor: '#007BF6',
        color: "#fff",
        borderRadius: 4,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
    },
})
