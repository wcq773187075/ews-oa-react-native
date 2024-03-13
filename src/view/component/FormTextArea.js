import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'

const FormTextArea = ({label,require=false,value,onChangeText=()=>{},placeholder='请填写'}) => {
  return (
    <View style={[styles.background]}>
    <View style={[styles.label]}><Text style={styles.lableFont}>{label}</Text>{require&&<Text style={{ color: "red" }}>*</Text>}</View>
    <TextInput style={styles.inputArea}  placeholderTextColor={"#ccc"} value={value} onChangeText={onChangeText} placeholder={placeholder}  multiline={true}  ></TextInput>
</View>
  )
}

export default FormTextArea

const styles = StyleSheet.create({
    empty: {
        height: 10
    },
    input: {
        marginLeft: 15,
        marginBottom: 15,
        marginRight: 15,
        padding:0,fontSize:16

    },
    lableFont:{
        color:'#000000',
        fontSize:15
    },
    inputArea: {
        marginLeft: 15,
        marginBottom: 15,
        marginRight: 15,
        minHeight:100,
        padding:0,
        textAlignVertical: 'top',
        fontSize:16

    },
    label: {
        flexDirection: "row", alignItems: 'center', padding: 15, flex: 1
    },
    picker: {
        flexDirection: "row", alignItems: 'center'
    },

    background: {
        backgroundColor: 'white'
    },
})