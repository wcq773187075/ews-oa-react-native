import { Text, StyleSheet, View } from 'react-native'
import React, { Component } from 'react'
import { Image } from 'react-native-animatable'

export default class Surname extends Component {

    render() {
        let { name, type,width=30,height=30,avatarUrl='' ,fontSize=14} = this.props
        const getSurname = (str) => {
            let surname = str.substring(0, 1)
            return surname
        }
        const getLastWord = (str) => {
            let surname = str.slice(-1)
            return surname
        }
        if(avatarUrl){
            return (<Image source={{ uri: avatarUrl }} style={{ width: width, height: width, borderRadius: 6 }} />)
        }else{
            return (<View style={[styles.surname,{width:width,height:height}]}><Text style={{color:'white',fontSize:fontSize}} >{type === 'first' ? getSurname(name):getLastWord(name)}</Text></View>)
        }

    }
}



const styles = StyleSheet.create({
    surname: {
        backgroundColor: '#007BF6',
        color: "#fff",
        borderRadius: 6,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        fontSize: 16
    },
})
