import { Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React,{useState} from 'react'
import RNPickerSelect from 'react-native-picker-select';
// import OADateTimePicker from '../../component/OADateTimePicker'
import MyDatePicker from './MyDatePicker';
import SpliteLine from './SpliteLine';
const FormSelectItem = ({ data, items, label, require, type,rightLabel,spliteLine,onChangeText,placeholder }) => {
    const [inputValueColor, setInputValueColor] = useState('');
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
                                    value={data.type}
                                    showPicker={true}
                                    placeholderTextColor={ '#9EA0A4'}
                                    onValueChange={(value) => {
                                        onChangeText;
                                        setInputValueColor((old)=>{old=value; return old}) }
                                    }
                                    items={items}
                                    useNativeAndroidPickerStyle={false}
                                    // pickerProps={{mode:'dropdown'}}
                                    style={pickerSelectStyles}
                                    textInputProps={Platform.OS === 'ios'
                                        ? ((inputValueColor===null||inputValueColor==='')?styles.inputIOSSelect:styles.inputIOS)
                                        :((inputValueColor===null||inputValueColor==='')?styles.inputAndroidSelect:styles.inputAndroid)
                                    }
                                />
                            </View>

                            <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>

                        </View>

                    }
                    {
                        type == 'date' && <View style={styles.picker}>
                            <MyDatePicker placeholder={placeholder||'请选择'} value={data} onConfirm={(date)=>{
                                    onChangeText(date)
                            }} style={{flex:1}} fontStyle={{fontSize:15,padding:15,paddingLeft:10}} />
                    
                            <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>
                        </View>
                    }
                    {
                        type == 'num' && <View style={styles.picker}>
                            <TextInput onChangeText={onChangeText} style={{ padding: Platform.OS=='ios'?15:10,flex:1,fontSize:15}} placeholder={placeholder||'请填写'} placeholderTextColor={"#ccc"} keyboardType={'numeric'}></TextInput>
                            <Text style={{ fontSize: 15, paddingRight: 15, paddingLeft: 10 }} >{rightLabel || '分'}</Text>
                        </View>
                    }
                    {
                        type == 'text' && <View style={styles.picker}>
                            <TextInput onChangeText={onChangeText} style={{ padding: Platform.OS=='ios'?15:10,flex:1,fontSize:15}} placeholder={placeholder||'请填写'} placeholderTextColor={"#ccc"} ></TextInput>
                            <Text style={{ fontSize: 15, paddingRight: 15, paddingLeft: 10 }} >{rightLabel || '分'}</Text>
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
        padding:15,
        color:'#333333'
    },
    inputAndroid: {
        fontSize: 15,
        padding:10,
        color:'#333333'
    },
    inputAndroidSelect: {
        fontSize: 15,
        padding:10,
        color:'#999999'
    },
    inputIOSSelect: {
        fontSize: 15,
        padding:15,
        color:'#999999'
    },
})

const pickerSelectStyles = {
    inputAndroid: {
      color: '#101010', // 设置选中后文本颜色为黑色
    },
  };
