import { Text, StyleSheet, View, Image } from 'react-native'
import React, { Component } from 'react'

export default class Surname extends Component {

    render() {
        let { name, type,avatar } = this.props
        const getSurname = (str) => {
            let surname = str.substring(0, 1)
            return surname
        }
        const getLastWord = (str) => {
            let surname = str.slice(-1)
            return surname
        }
        return (
            <View style={styles.surname}>
                {avatar==null&&<Text style={{color:'white'}} >{type === 'first' ? getSurname(name):getLastWord(name)}</Text>}
                {avatar!=null&&<Image source={{ uri: avatar }} style={{ width: 30, height: 30, borderRadius: 3 }} />}
                </View>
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
