import { Text, StyleSheet, View } from 'react-native'
import React, { Component } from 'react'

export default class Surname extends Component {

    render() {
        let { name } = this.props
        const getSurname = (str) => {
            console.log(str)
            let surname = str.substring(0, 1)
            return surname
        }
        return (
            <Text style={styles.surname}>
                {getSurname(name)}
            </Text>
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
