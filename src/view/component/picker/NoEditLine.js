import { Text, StyleSheet, View, TextInput } from 'react-native'
import React from 'react'
import SpliteLine from '../SpliteLine'

const NoEditLine = ({ label, content}) => {
  return (
    <View style={{ backgroundColor: 'white' }}>
      <View style={{ flexDirection: "row", alignItems: 'center', height: 55 }}>
        <Text style={[styles.label]}>{label}</Text>
        <Text style={[styles.content]} >{content}</Text>
      </View>
      <SpliteLine style={styles.line} />
    </View>
  )

}
export default NoEditLine

const styles = StyleSheet.create({
  line: {
    paddingLeft: 20,
    paddingRight: 20
  },
  label: {
    paddingLeft: 20,
    color: '#666666',
    fontSize: 16,
    width: 100
  },
  content: {
    fontSize: 16,
    flex: 1,
    color:'#101010'
  },
  picker: {
    flexDirection: "row", alignItems: 'center', flex: 1
  },
  select: {
    flex: 1
  }
})
const pickerSelectStyles = {
  inputAndroid: {
    color: '#101010', // 设置选中后文本颜色为黑色
  },
};
