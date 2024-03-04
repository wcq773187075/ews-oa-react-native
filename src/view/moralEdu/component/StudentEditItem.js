import { Text, StyleSheet, View, TextInput } from 'react-native'
import React from 'react'
import SpliteLine from '../../component/SpliteLine'
import OaPicker from '../../component/OaPicker';

const SdutentEditItem = ({ label, content, onChangeText, list, placeholder }) => {
  return (
    <View style={{ backgroundColor: 'white' }}>
      <View style={{ flexDirection: "row", alignItems: 'center', height: 55}}>
        <Text style={[styles.label]}>{label}</Text>

        {/* <Text style={[styles.content]}>{this.props.content}</Text> */}

        {

          list == null ?
            <TextInput
              placeholder={placeholder}
              style={[styles.content]}
              onChangeText={onChangeText}
              value={content}
            /> : <View style={styles.picker}>
                <OaPicker value={content} style={{flex:1,justifyContent:'center' }} placeholder={placeholder} onChangeText={onChangeText} items={list} showIcon={false} position='left' showRightIcon={true} ></OaPicker>
              </View>
        }
      </View>
      <SpliteLine style={styles.line} />
    </View>
  )

}
export default SdutentEditItem

const styles = StyleSheet.create({
  line: {
    paddingLeft: 20,
    paddingRight: 20
  },
  label: {
    paddingLeft: 20,
    color: '#666666',
    fontSize: 16,
    width: '35%'
  },
  content: {
    fontSize: 16,
    // backgroundColor:"red",
    padding:10
  },
  picker: {
    flexDirection: "row", alignItems: 'center', flex: 1
  },
  select: {
    flex: 1,
    justifyContent:'center',alignItems:'center'
  }
})
const pickerSelectStyles = {
  inputAndroid: {
    color: '#101010', // 设置选中后文本颜色为黑色
  },
};
