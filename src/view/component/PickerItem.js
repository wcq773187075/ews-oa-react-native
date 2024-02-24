import { Text, StyleSheet, View, TextInput, Dimensions } from 'react-native'
import React from 'react'
import RNPickerSelect from 'react-native-picker-select';

const PickerItem = ({ label, content, onChangeText, list, placeholder,fontSize }) => {
    let pickerFontSize = 16
    if(fontSize){
        pickerFontSize=fontSize
    }
    return (
        <View style={styles.pick}>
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
                // textInputProps={{ fontSize: 16 }}
                textInputProps={Platform.OS === 'ios'
                    ? {
                        color: '#101010', // 设置选中后文本颜色为黑色
                        fontSize: pickerFontSize               
                    }
                    : {
                        alignItems: 'center',
                        textAlign: 'center',
                        justifyContent: 'center',
                        fontSize: pickerFontSize,
                    }
                }
            />
        </View>
    )

}
export default PickerItem

const styles = StyleSheet.create({
    // line: {
    //     paddingLeft: 20,
    //     paddingRight: 20
    // },
    // label: {
    //     paddingLeft: 20,
    //     color: '#666666',
    //     fontSize: 16,
    //     width: 100
    // },
    // content: {
    //     fontSize: 16
    // },
    // picker: {
    //     flexDirection: "row", alignItems: 'center', flex: 1
    // },
    // select: {
    //     flex: 1
    // },
    pick: {
        width: Dimensions.get('window').width / 3,
        fontSize: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',

    },
})
const pickerSelectStyles = {
    inputAndroid: {
        color: '#101010', // 设置选中后文本颜色为黑色
        fontSize: 16

    },
    inputIOS: {
        // color:'#101010',
        alignItems: 'center',
        textAlign: 'center',
        justifyContent: 'center',
        fontSize: 16,
    }
};
