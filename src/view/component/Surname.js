import { Text, StyleSheet, View } from 'react-native'
import React, { Component } from 'react'

export default class Surname extends Component {

    render() {
        let { name, type } = this.props
        const getSurname = (str) => {
            let surname = str.substring(0, 1)
            return surname
        }
        const getLastWord = (str) => {
            let surname = str.slice(-1)
            return surname
        }
        return (
            type === 'first' ? <Text style={styles.surname}>{getSurname(name)}</Text> : <Text style={styles.surname}>{getLastWord(name)}</Text>
        )
    }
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
        fontSize: 16
    },
})
