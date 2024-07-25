import { Text, StyleSheet, View, TextInput, Dimensions } from 'react-native'
import React, { useEffect, useState } from 'react'
import OaPicker from './OaPicker';

const PickerItem = ({ label, content, onChangeText, list, placeholder, fontSize }) => {
    let pickerFontSize = 16
    const [contenValue, setContentValue] = useState(content);
    if (fontSize) {
        pickerFontSize = fontSize
    }
    useEffect(() => {
        setContentValue(content);
    }, [content])
    return (
        <View style={styles.pick}>

            <OaPicker placeholder={placeholder} items={list} value={contenValue} onChangeText={(text) => {
                setContentValue(text)
                onChangeText(text);
            }} isFlex={false} ></OaPicker>
        </View>
    )

}
export default PickerItem

const styles = StyleSheet.create({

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
