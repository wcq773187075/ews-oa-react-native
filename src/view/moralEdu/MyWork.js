import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Calendar } from 'react-native-calendars'

const MyWork = () => {
  return (
    <View>
      <Text>MyWork</Text>
      <Calendar locale={'zh-CN'}  />
    
    </View>
  )
}

export default MyWork

const styles = StyleSheet.create({})
