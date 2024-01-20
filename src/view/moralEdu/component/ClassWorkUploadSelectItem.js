import { Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useRef, useState } from 'react'
import RNPickerSelect, { defaultStyles } from 'react-native-picker-select';
// import OADateTimePicker from '../../component/OADateTimePicker'
import DateTimePicker from '@react-native-community/datetimepicker';
import MyPicker from '../../component/MyPicker';
import MyDatePicker from '../../component/MyDatePicker';
import DatePickerModal from '../../component/DatePickerModal';
const ClassWorkUploadSelectItem = ({ data, items, label, require, type }) => {
    return (
        <View>
            <View style={[styles.background]}>
                <View style={[styles.label]}>
                    <View style={{ marginRight: 30, flexDirection: "row", }}>
                        <Text style={styles.lableFont}>{label}</Text><Text style={{ color: "red" }}>{require ? '*' : ''}</Text>
                    </View>
                    {

                        type == 'select' &&
                        <View style={styles.picker}>
                            <View style={{ flex: 1 }}>
                                <RNPickerSelect placeholder={{
                                    label: '请选择',
                                    value: null,
                                     color: '#ccc',
                                }}
                                    value={data.type}
                                    showPicker={true}
                                    placeholderTextColor={ '#9EA0A4'}
                                    onValueChange={() => { }}
                                    items={items}
                                    useNativeAndroidPickerStyle={false}
                                    // pickerProps={{mode:'dropdown'}}
                                    textInputProps={Platform.OS === 'ios'
                                        ? styles.inputIOS
                                        : styles.inputAndroid}
                                />
                            </View>

                            <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>

                        </View>

                    }
                    {
                        type == 'date' && <View style={styles.picker}>
                            <MyDatePicker placeholder="请选择" value={data} onConfirm={(date)=>{
                                    console.log("选中ss："+date)
                            }} style={{flex:1}} fontStyle={{fontSize:15,padding:15}} />
                    
                            <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>
                        </View>
                    }
                    {
                        type == 'num' && <View style={styles.picker}>
                            <TextInput style={{ padding: Platform.OS=='ios'?15:10,flex:1,fontSize:15}} placeholder='请填写' placeholderTextColor={"#ccc"} keyboardType={'numeric'}></TextInput>
                            <Text style={{ fontSize: 15, paddingRight: 15, paddingLeft: 10 }} >分</Text>
                        </View>
                    }

                </View>
            </View>
        </View >
    )
}

export default ClassWorkUploadSelectItem
const styles = StyleSheet.create({
    label: {
        flexDirection: "row", alignItems: 'center', paddingLeft:15, flex: 1
    },
    picker: {
        flexDirection: "row", alignItems: 'center', flex: 1
    },

    background: {
        backgroundColor: 'white'
    },
    container: {
        flex: 1
    },
    lableFont: {
        color: '#000000',
        fontSize:15
    },
    inputIOS: {
        fontSize: 15,
        padding:15
    },
    inputAndroid: {
        fontSize: 15,
        padding:10
    },
})
