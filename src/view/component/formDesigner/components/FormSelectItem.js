import { Alert, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View,Button } from 'react-native'
import React, { useEffect, useState,useRef } from 'react'
import MyDatePicker from '../../MyDatePicker';
import MyDateHalfPicker from '../../MyDateHalfPicker'
import SpliteLine from '../../SpliteLine';
import MyFilePicker from '../../MyFilePicker';
import OaPicker from '../../OaPicker';
import UploadFileView from './UploadFileView';

const componentName = {
    Uploader:'上传组件',
    Select:'选择框组',
    DatePicker:'日期选择器',
    Text:'单行文本',
    TimePicker:'时间选择器',
    Number:'数字',
    TextArea:'多行文本',
}

const FormUseItem = ({ data, items, label, require, type,rightLabel,spliteLine,onChangeText=()=>{},placeholder,format,dateMode,}) => {
    
    const FormRef = useRef(null);
    useEffect(()=>{
        if(FormRef.current){
            if(data){
                if(type == 'Number'){
                    FormRef.current.setNativeProps({ text: String(data) })
                }
            }
        }
    },[data])

    if(type == 'Uploader'){
        return <UploadFileView onSuccess={(val) => {
            let files = val.map(e => { return e.file });
            onChangeText(JSON.stringify(files))
          }}></UploadFileView>
    }


    return (
        <View>
            <View style={[styles.background]}>
                <View style={[styles.label]}>
                    <View style={{ marginRight: 30, flexDirection: "row", }}>
                        <Text style={styles.lableFont}>{label}</Text><Text style={{ color: "red",width:8}}>{require ? '*' : ''}</Text>
                    </View>
                    {
                        type == 'Select' &&
                        <View style={[styles.picker]}>
                            <View style={{ flex: 1}}>
                            <OaPicker
                                    value={data}
                                    items={items}
                                    onChangeText={onChangeText}
                                    placeholder={'请选择'}
                                    position='left'
                                    showIcon={false}
                                    showRightIcon={true}
                                    style={{ paddingLeft: 15, paddingVertical: 5,flex:1 }}></OaPicker>
                        
                            </View>

                        </View>

                    }
                    {
                        type == 'DatePicker' && <View style={styles.picker}>
                            <MyDatePicker placeholder={placeholder||'请选择'} value={data} showRightIcon={true} mode={dateMode} formatt={format} onConfirm={(date)=>{
                                    onChangeText(date)
                            }} style={{flex:1}} fontStyle={{fontSize:16,padding:15,paddingLeft:15}} />
                    
                            {/* <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text> */}
                        </View>
                    }
                       {
                        type == 'Uploader' && <View style={styles.picker}>
                            <MyFilePicker placeholder={placeholder||'请选择'} value={data} items={items} onConfirm={(value,setIsPickerVisible)=>{
                                    onChangeText(value,setIsPickerVisible)
                            }} style={{flex:1}} fontStyle={{fontSize:16,padding:15,paddingLeft:20}} />
                    
                            <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>
                        </View>
                    }
                     {
                        type == 'dateHalf' && <View style={styles.picker}>
                            <MyDateHalfPicker placeholder={placeholder||'请选择'} value={data} mode={dateMode} formatt={format} onConfirm={(date)=>{
                                    onChangeText(date)
                            }} style={{flex:1}} fontStyle={{fontSize:16,padding:15,paddingLeft:20}} />
                    
                            <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>
                        </View>
                    }
                    {
                        type == 'Number' && <View style={styles.picker}>
                            <TextInput ref={FormRef} onChangeText={onChangeText} value={data?String(data):data}  style={{ padding: Platform.OS=='ios'?15:10,flex:1,fontSize:16}}
                             placeholder={placeholder||'请填写'} placeholderTextColor={"#ccc"} keyboardType={'numeric'}></TextInput>
                            <Text style={{ fontSize: 16, paddingRight: 15, paddingLeft: 15 }} >{rightLabel || '分'}</Text>
                        </View>
                    }
                    {
                        type == 'Text' && <View style={styles.picker}>
                            <TextInput onChangeText={onChangeText} style={{ padding: Platform.OS=='ios'?15:10,flex:1,fontSize:16}}
                             placeholder={placeholder||'请填写'} value={data} placeholderTextColor={"#ccc"} ></TextInput>
                            <Text style={{ fontSize: 16, paddingRight: 15, paddingLeft: 15 }} ></Text>
                        </View>
                    }
                    {
                        type == 'show' && <View style={styles.picker}>
                            <TextInput editable={false} style={{ padding: Platform.OS=='ios'?15:10,flex:1,fontSize:16, color:'black'}}
                             value={data}  ></TextInput>
                            <Text style={{ fontSize: 16,paddingRight: 15, paddingLeft: 15 }} ></Text>
                        </View>
                    }
                    {
                        type == 'navigate' && <View style={styles.picker}>
                            
                                <TouchableOpacity style={{ padding: Platform.OS=='ios'?15:10,flex:1,fontSize:15, color:'black'}}
                                    onPress={()=>{}}>
                                    <Text style={{color:'#ccc',fontSize:16}}>请选择</Text>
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

export default FormUseItem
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

