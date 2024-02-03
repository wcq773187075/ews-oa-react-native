import { Text, StyleSheet, View, TextInput } from 'react-native'
import React from 'react'
import SpliteLine from '../../component/SpliteLine'
import RNPickerSelect from 'react-native-picker-select';

const EditPicker = ({ label, content, onChangeText, list, placeholder }) => {
    return (
        <View style={{ backgroundColor: 'white' }}>
            <View style={{ flexDirection: "row", alignItems: 'center', height: 55 }}>
                <Text style={[styles.label]}>{label}</Text>
                <View style={styles.picker}>
                    <View style={styles.select}>
                        <RNPickerSelect
                            placeholder={{
                                label: placeholder,
                                value: null,
                                color: '#9EA0A4',
                            }}
                            style={pickerSelectStyles}
                            useNativeAndroidPickerStyle={false}
                            value={content}
                            onValueChange={onChangeText}
                            items={list}
                            doneText="确认"
                            // pickerProps={{mode:'dropdown'}}
                            textInputProps={{ fontSize: 16 }}

                        />
                    </View>

                    <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>
                </View>

            </View>
            <SpliteLine style={styles.line} />
        </View>
    )

}
export default EditPicker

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
        fontSize: 16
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
