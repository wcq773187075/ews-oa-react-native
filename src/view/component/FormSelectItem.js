import { Alert, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View,Button } from 'react-native'
import React, { useEffect, useState,useRef } from 'react'
import RNPickerSelect from 'react-native-picker-select';
// import OADateTimePicker from '../../component/OADateTimePicker'
import MyDatePicker from './MyDatePicker';
import MyDateHalfPicker from './MyDateHalfPicker'
import SpliteLine from './SpliteLine';
import MyFilePicker from './MyFilePicker';
const FormSelectItem = ({ data, items, label, require, type,rightLabel,spliteLine,onChangeText=()=>{},placeholder,format,dateMode,routePath,onConfirm=(v)=>{} }) => {
    
    const FormRef = useRef(null);
    useEffect(()=>{
        if(FormRef.current){
            if(data){
                if(type == 'num'){
                    FormRef.current.setNativeProps({ text: String(data) })
                }
            }
        }
    },[data])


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
                                    label: placeholder||'请选择',
                                    value: null,
                                     color: '#ccc',
                                }}
                                    ref={FormRef}
                                    value={data}
                                    showPicker={true}
                                    placeholderTextColor={ '#9EA0A4'}
                                    onValueChange={onChangeText}
                                    items={items}
                                    useNativeAndroidPickerStyle={false}
                                    // pickerProps={{mode:'dropdown'}}
                                    style={pickerSelectStyles}
                                    onDonePress={onConfirm}
                                    doneText="确认"
                                    // textInputProps={Platform.OS === 'ios'
                                    //     ? styles.inputIOS
                                    //     : styles.inputAndroid}
                                />
                            </View>

                            <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>

                        </View>

                    }
                    {
                        type == 'date' && <View style={styles.picker}>
                            <MyDatePicker placeholder={placeholder||'请选择'} value={data} mode={dateMode} formatt={format} onConfirm={(date)=>{
                                    onChangeText(date)
                            }} style={{flex:1}} fontStyle={{fontSize:15,padding:15,paddingLeft:10}} />
                    
                            <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>
                        </View>
                    }
                       {
                        type == 'file' && <View style={styles.picker}>
                            <MyFilePicker placeholder={placeholder||'请选择'} value={data} items={items} onConfirm={(value,setIsPickerVisible)=>{
                                    onChangeText(value,setIsPickerVisible)
                            }} style={{flex:1}} fontStyle={{fontSize:15,padding:15,paddingLeft:10}} />
                    
                            <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>
                        </View>
                    }
                     {
                        type == 'dateHalf' && <View style={styles.picker}>
                            <MyDateHalfPicker placeholder={placeholder||'请选择'} value={data} mode={dateMode} formatt={format} onConfirm={(date)=>{
                                    onChangeText(date)
                            }} style={{flex:1}} fontStyle={{fontSize:15,padding:15,paddingLeft:10}} />
                    
                            <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>
                        </View>
                    }
                    {
                        type == 'num' && <View style={styles.picker}>
                            <TextInput ref={FormRef} onChangeText={onChangeText} value={data?String(data):data}  style={{ padding: Platform.OS=='ios'?15:10,flex:1,fontSize:15}}
                             placeholder={placeholder||'请填写'} placeholderTextColor={"#ccc"} keyboardType={'numeric'}></TextInput>
                            <Text style={{ fontSize: 15, paddingRight: 15, paddingLeft: 10 }} >{rightLabel || '分'}</Text>
                        </View>
                    }
                    {
                        type == 'text' && <View style={styles.picker}>
                            <TextInput onChangeText={onChangeText} style={{ padding: Platform.OS=='ios'?15:10,flex:1,fontSize:15}}
                             placeholder={placeholder||'请填写'} value={data} placeholderTextColor={"#ccc"} ></TextInput>
                            <Text style={{ fontSize: 15, paddingRight: 15, paddingLeft: 10 }} ></Text>
                        </View>
                    }
                    {
                        type == 'show' && <View style={styles.picker}>
                            <TextInput editable={false} style={{ padding: Platform.OS=='ios'?15:10,flex:1,fontSize:15, color:'black'}}
                             value={data}  ></TextInput>
                            <Text style={{ fontSize: 15, paddingRight: 15, paddingLeft: 10 }} ></Text>
                        </View>
                    }
                    {
                        type == 'navigate' && <View style={styles.picker}>
                            
                                <TouchableOpacity style={{ padding: Platform.OS=='ios'?15:10,flex:1,fontSize:15, color:'black'}}
                                    onPress={()=>{Alert.alert('22222')}}>
                                    <Text style={{color:'#ccc'}}>请选择</Text>
                                </TouchableOpacity>
                            <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>
                        </View>
                    }
                </View>
                {/* 是否展示下划线 */}
                { spliteLine?(<SpliteLine style={styles.line}></SpliteLine>):''}
            </View>
        </View >
    )
}

export default FormSelectItem
const styles = StyleSheet.create({
    line: {
        paddingLeft: 16,
        paddingRight: 16
      },
    label: {
        flexDirection: "row", alignItems: 'center', paddingLeft:15, flex: 1
    },
    picker: {
        flexDirection: "row", alignItems: 'center', flex: 1,minHeight:30
    },

    background: {
        backgroundColor: 'white'
    },
    container: {
        flex: 1
    },
    lableFont: {
        color: '#000000',
        fontSize:16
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

const pickerSelectStyles = {
    inputAndroid: {
      color: '#101010', // 设置选中后文本颜色为黑色
      fontSize: 15,
      padding:10
    },
    inputIOS: {
        color: '#101010', // 设置选中后文本颜色为黑色
        fontSize: 15,
        padding:15
      },
  };

