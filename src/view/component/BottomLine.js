import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import NoData from './NoData'

const BottomLine = ({ hasMoreData, dataLength }) => {
  // console.log('dataLength',dataLength)
  return (
    <View>
      {(dataLength!=undefined&&dataLength===0)&&<NoData></NoData>}
      <View style={[{ alignItems: 'center', marginTop: 5 }, { display: hasMoreData? 'none' : 'flex' }]} >
        {dataLength > 0&&<Text style={{ color: "#ccc", marginTop: 10 }}> ———  我是有底线的  ——— </Text> }        
      </View>
    </View>
  )
}

export default BottomLine

const styles = StyleSheet.create({})
