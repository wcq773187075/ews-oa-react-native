import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const BottomLine = ({hasMoreData}) => {
  // console.log(hasMoreData)
    return (
    <View style={[{ alignItems: 'center',marginTop:5 }, { display: hasMoreData ? 'none' : 'flex' }]} >
      <Text style={{color:"#ccc",marginTop:10}}> ———  我是有底线的  ——— </Text>
    </View>
  )
}

export default BottomLine

const styles = StyleSheet.create({})
