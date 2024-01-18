import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';

import ClassWorkUploadSelectItem from './component/ClassWorkUploadSelectItem';

const ClassWorkUpload = () => {
    const sex = [
        { label: '男', value: '男' },
        { label: '女', value: '女' },]
    const [data, setData] = useState({ type: '' });
    return (
        <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
            <ScrollView style={styles.container}>
                <View style={styles.empty} />
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text>检查标题</Text><Text style={{ color: "red" }}>*</Text></View>
                    <TextInput style={styles.input} placeholder='请填写'></TextInput>
                </View>
                <View style={styles.empty} />
               
               <ClassWorkUploadSelectItem data={data} items={sex} label='检查类型' type='select' require={true} />
               <View style={styles.empty} />
               <ClassWorkUploadSelectItem data={data} items={sex} label='检查时间' type='select' require={true} />
               <View style={styles.empty} />
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text>检查内容</Text><Text style={{ color: "red" }}>*</Text></View>
                    <TextInput style={[styles.inputArea]} placeholder='请填写'  multiline={true}  ></TextInput>
                </View>
                <View style={styles.empty} />
               <ClassWorkUploadSelectItem data={data} items={sex} label='获取积分' type='num' require={true} />
               <View style={styles.empty} />
               <ClassWorkUploadSelectItem data={data} items={sex} label='对应班级' type='select' require={true} />




            </ScrollView>



            <TouchableOpacity style={styles.editBtnTouch} onPress={handleSubmit}>
                <View style={styles.editBtn}>
                    <Text style={styles.editBtnFont}>提交</Text>
                </View>
            </TouchableOpacity>
        </SafeAreaView>
    )
}
const handleSubmit = () => {
    Alert.alert("提示", "确认要保存?", [
        { text: '确认', onPress: () => console.log('确认') },
        { text: '取消', onPress: () => console.log('取消') },
    ])
    // console.log(formData);  
    // 在这里处理表单提交逻辑，例如发送请求到服务器  
};

export default ClassWorkUpload

const styles = StyleSheet.create({
    empty: {
        height: 10
    },
    input: {
        marginLeft: 15,
        marginBottom: 15,
        marginRight: 15,

    },
    inputArea: {
        marginLeft: 15,
        marginBottom: 15,
        marginRight: 15,
        minHeight:100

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
    container: {
        flex: 1
    },
    editBtn: {
        height: 50,
        backgroundColor: 'white',
        shadowOpacity: 0.1,
        justifyContent: 'center',
        alignItems: 'center',
        color: '#007EFF'
    },
    editBtnFont: {
        color: '#007EFF',
        fontSize: 16
    }
})