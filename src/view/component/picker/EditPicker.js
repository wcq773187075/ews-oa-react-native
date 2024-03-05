import { Text, StyleSheet, View, TextInput } from 'react-native'
import React from 'react'
import SpliteLine from '../../component/SpliteLine'
import OaPicker from '../OaPicker';

const EditPicker = ({ label, content, onChangeText, list, placeholder }) => {
    return (
        <View style={{ backgroundColor: 'white' }}>
            <View style={{ flexDirection: "row", alignItems: 'center', height: 55 }}>
                <Text style={[styles.label]}>{label}</Text>
                <View style={styles.picker}>
                        <OaPicker items={list} placeholder={placeholder} style={{flex:1}} value={content} onChangeText={onChangeText} showIcon={false} position='left' showRightIcon={true}></OaPicker>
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
})
const pickerSelectStyles = {
    inputAndroid: {
        color: '#101010', // 设置选中后文本颜色为黑色
    },
};
