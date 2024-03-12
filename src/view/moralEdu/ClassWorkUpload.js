import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';

import ClassWorkUploadSelectItem from './component/ClassWorkUploadSelectItem';
import { dictWithLabel, getDictValueList } from '../../request/api/dict';
import { format } from 'date-fns';
import { da } from 'date-fns/locale';
import { apiPost } from '../../request/http';
import Api from '../../request/api/Api';
import Toast from 'react-native-toast-hybrid';
const ClassWorkUpload = ({route,navigation}) => {
    const [data, setData] = useState({checkTitle:'',checkContent:'',checkType: '' ,checkDate:format(new Date(),'yyyy-MM-dd HH:mm'),classIds:[]});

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

            setData({...data,classIds:route.params.data.classList})
        }
      },[route.params]);
      const handleSubmit = () => {
        Alert.alert("提示", "确认要保存?", [
            { text: '确认', onPress: () => {
                var formData={...data}
                formData.classIds=data.classIds.map(e=>{return e.id}).join('、')
                formData.checkDate=data.checkDate+":00"
                console.log(formData)
                apiPost(Api.moralEdu.classCheckAdd,formData).then(res=>{
                    if(res.data.success){
                        // Alert.alert('提示','提交成功');
                        Toast.info('提交成功');
                        // Toast.loading("xx");
                        navigation.navigate('ClassCheckList');
    
                    }else{
                        Alert.alert('提示',res.data.msg);
                    }
                });
            } },
            { text: '取消', onPress: () => console.log('取消') },
        ])
        // console.log(formData);  
        // 在这里处理表单提交逻辑，例如发送请求到服务器  
    };
    
    return (
        <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
                  <KeyboardAvoidingView behavior="position"  style={{ flex: 1 }}>
            <ScrollView style={styles.container}>
                <View style={styles.empty} /> 
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>检查标题</Text><Text style={{ color: "red" }}>*</Text></View>
                    <TextInput style={styles.input} placeholder='请填写' value={data.checkTitle} onChangeText={(val)=>setData({...data,checkTitle:val})} placeholderTextColor={"#ccc"}></TextInput>
                </View>
                <View style={styles.empty} />
               
               <ClassWorkUploadSelectItem data={data.checkType} items={dictWithLabel(dictList['classCheckType'])} label='检查类型' type='select' require={true}  onChange={(value)=>{setData({...data,checkType:value})}} />
               <View style={styles.empty} />
               <ClassWorkUploadSelectItem data={data.checkDate}  label='检查时间' type='date' require={true}  onChange={(value)=>{setData({...data,checkDate:format(value,'yyyy-MM-dd HH:mm')})}} />
               <View style={styles.empty} />
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>检查内容</Text><Text style={{ color: "red" }}>*</Text></View>
                    <TextInput style={styles.inputArea}  placeholderTextColor={"#ccc"} value={data.checkContent} onChangeText={(val)=>{setData({...data,checkContent:val})}} placeholder='请填写'  multiline={true}  ></TextInput>
                </View>
                <View style={styles.empty} />
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>检查结果</Text><Text style={{ color: "red" }}>*</Text></View>
                    <TextInput style={styles.inputArea}  placeholderTextColor={"#ccc"} value={data.checkResult} onChangeText={(val)=>{setData({...data,checkResult:val})}} placeholder='请填写'  multiline={true}  ></TextInput>
                </View>
                <View style={styles.empty} />
               <ClassWorkUploadSelectItem data={data.points}  label='获取积分' type='num' require={true}  onChange={(value)=>{setData({...data,points:value})}}/>
               <View style={styles.empty} />
               <ClassWorkUploadSelectItem data={data.classIds.length+"个"} items={data.classIds} label='对应班级' navigation={navigation}
                type='classSelect' require={true} />
                <View style={styles.empty} />
                <View style={styles.empty} />

            </ScrollView>
            </KeyboardAvoidingView>

            <TouchableOpacity  onPress={handleSubmit}>
                <View style={styles.editBtn}>
                    <Text style={styles.editBtnFont}>提交</Text>
                </View>
            </TouchableOpacity>
        </SafeAreaView>
    )
}

export default ClassWorkUpload

const styles = StyleSheet.create({
    empty: {
        height: 10
    },
    input: {
        marginLeft: 15,
        marginBottom: 15,
        marginRight: 15,
        padding:0,fontSize:16

    },
    inputArea: {
        marginLeft: 15,
        marginBottom: 15,
        marginRight: 15,
        minHeight:100,
        padding:0,
        textAlignVertical: 'top',
        fontSize:16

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
        flexGrow: 1
    },
      // 底部按钮
    editBtn: {
        height: 50,
        backgroundColor: 'white',
        shadowOpacity: 0.1,
        justifyContent: 'center',
        alignItems: 'center',
        color: '#007EFF',
        elevation: 4,
        elevation:5,
        shadowOffset:-1,
        shadowOpacity:0.1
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
