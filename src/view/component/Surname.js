import { Text, StyleSheet, View } from 'react-native'
import React, { Component } from 'react'
import { Image } from 'react-native-animatable'

export default class Surname extends Component {

    render() {
        let { name, type,width=30,height=30,avatarUrl=null,fontSize=14,borderRadius=6,backgroundColor='#007BF6'} = this.props
        const getSurname = (str) => {
            if(!str){
                return '';
            }
            let surname = str.substring(0, 1)
            return surname
        }
        const getLastWord = (str) => {
            if(!str){
                return '';
            }
            let surname = str.slice(-1)
            return surname
        }
        if(avatarUrl){
            return (<Image source={{ uri: avatarUrl }} style={{ width: width, height: width, borderRadius: borderRadius }} />)
        }else{
            return (<View style={[styles.surname,{width:width,height:height,borderRadius:borderRadius,backgroundColor:backgroundColor}]}><Text style={{color:'white',fontSize:fontSize}} >{type === 'first' ? getSurname(name):getLastWord(name)}</Text></View>)
        }

    }
}



const styles = StyleSheet.create({
    surname: {
        color: "#fff",
        borderRadius: 6,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        fontSize: 16
    },
})
