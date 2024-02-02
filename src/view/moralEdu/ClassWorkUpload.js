import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';

import ClassWorkUploadSelectItem from './component/ClassWorkUploadSelectItem';
import { dictWithLabel, getDictValueList } from '../../request/api/dict';
import { format } from 'date-fns';

const ClassWorkUpload = ({route,navigation}) => {
    const [data, setData] = useState({ type: '' ,date:format(new Date(),'yyyy-MM-dd HH:mm'),classes:[]});

    const [dictList, setDictList] = useState([]);

    const getDict = async () => {
        const dicts = await getDictValueList(['classCheckType'])
        setDictList(dicts);
      }

      useEffect(()=>{
        getDict();
      },[]);

      useEffect(()=>{
        console.log("route",route)
        if(route.params&&route.params.from =='ClassSelecter'){

            setData({...data,classes:route.params.data.classList})
        }
      },[route.params]);

    return (
        <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
            <ScrollView style={styles.container}>
                <View style={styles.empty} /> 
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>检查标题</Text><Text style={{ color: "red" }}>*</Text></View>
                    <TextInput style={styles.input} placeholder='请填写' placeholderTextColor={"#9EA0A4"}></TextInput>
                </View>
                <View style={styles.empty} />
               
               <ClassWorkUploadSelectItem data={data.type} items={dictWithLabel(dictList['classCheckType'])} label='检查类型' type='select' require={true}  onchange={(value)=>{setData({...data,type:value})}} />
               <View style={styles.empty} />
               <ClassWorkUploadSelectItem data={data.date}  label='检查时间' type='date' require={true}  onchange={(value)=>{setData({...data,date:value})}} />
               <View style={styles.empty} />
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>检查内容</Text><Text style={{ color: "red" }}>*</Text></View>
                    <TextInput style={styles.inputArea}  placeholderTextColor={"#9EA0A4"} placeholder='请填写'  multiline={true}  ></TextInput>
                </View>
                <View style={styles.empty} />
               <ClassWorkUploadSelectItem data={data.num}  label='获取积分' type='num' require={true}  onchange={(value)=>{setData({...data,type:value})}}/>
               <View style={styles.empty} />
               <ClassWorkUploadSelectItem data={data.classes.length+"个"} items={data.classes} label='对应班级' navigation={navigation}
                type='classSelect' require={true} />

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
        padding:0

    },
    inputArea: {
        marginLeft: 15,
        marginBottom: 15,
        marginRight: 15,
        minHeight:100,
        padding:0,
        textAlignVertical: 'top',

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
        color: '#007EFF',
        elevation: 4,
    },
    editBtnFont: {
        color: '#007EFF',
        fontSize: 15
    },
    lableFont:{
        color:'#000000',
        fontSize:15
    }
})
