import { Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import RNPickerSelect from 'react-native-picker-select';
// import OADateTimePicker from '../../component/OADateTimePicker'
import MyDatePicker from '../../component/MyDatePicker';
import OaPicker from '../../component/OaPicker';
const ClassWorkUploadSelectItem = ({ data, items, label, require, type, onChange, navigation }) => {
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


                            <View style={{ flex: 1,flexDirection:1 }}>
                                <OaPicker
                                    data={data}
                                    items={items}
                                    onChangeText={onChange}
                                    placeholder={'请选择'}
                                    position='left'
                                    showIcon={false}
                                    showRightIcon={true}
                                    style={{ paddingLeft: 15, paddingVertical: 5,flex:1 }}></OaPicker>
                                {/* <RNPickerSelect placeholder={{
                                    label: '请选择',
                                    value: null,
                                    color: '#ccc',
                                }}
                                    value={data}
                                    showPicker={true}
                                    placeholderTextColor={'#9EA0A4'}
                                    onValueChange={onChange}
                                    items={items}
                                    style={pickerSelectStyles}
                                    useNativeAndroidPickerStyle={false}
                                    doneText="确认"
                                    // pickerProps={{mode:'dropdown'}}
                                    textInputProps={Platform.OS === 'ios'
                                        ? styles.inputIOS
                                        : styles.inputAndroid}
                                /> */}
                            </View>

                        </View>

                    }
                    {
                        type == 'date' && <View style={styles.picker}>
                            <MyDatePicker placeholder="请选择" value={data} onConfirm={onChange} style={{ flex: 1 }} showRightIcon={true} fontStyle={{ fontSize: 15, padding: 15 }} />
                        </View>
                    }
                    {
                        type == 'classSelect' &&
                        <TouchableOpacity style={styles.picker} onPress={() => { navigation.navigate('ClassSelecter', { from: 'ClassWorkUpload', data: items }) }} >
                            {/* <View > */}
                            <Text style={{ padding: 15, flex: 1, fontSize: 15, color: items.length > 0 ? '#000' : '#ccc' }} placeholder='请填写'>{items.length > 0 ? items.length + '个' : '请选择'}</Text>
                            <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>
                            {/* </View> */}
                        </TouchableOpacity>

                    }
                    {
                        type == 'num' && <View style={styles.picker}>
                            <TextInput onChangeText={onChange} style={{ padding: Platform.OS == 'ios' ? 15 : 10, flex: 1, fontSize: 15 }} value={data} placeholder='请填写' placeholderTextColor={"#ccc"} keyboardType={'numeric'}></TextInput>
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
        flexDirection: "row", alignItems: 'center', paddingLeft: 15, flex: 1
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
        fontSize: 15
    },
    inputIOS: {
        fontSize: 15,
        padding: 15
    },
    inputAndroid: {
        fontSize: 15,
        padding: 10
    },
})
const pickerSelectStyles = {
    inputAndroid: {
        color: '#101010', // 设置选中后文本颜色为黑色
    },
};
