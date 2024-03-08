import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Image } from 'react-native-animatable'

export default function NoData() {
  return (
    <View style={{justifyContent:'center',alignItems:'center',marginTop:100}}><Image source={require('../../assets/img/nodata.png')} style={{width:150,height:150}}></Image></View>
  )
}

const styles = StyleSheet.create({})