import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import ClassFormItem from './component/ClassFormItem'
import { apiGet, apiPost } from '../../request/http'
import Api from '../../request/api/Api'
const TabClass = ({route}) => {

    const [dataObj,setDataObj]=useState({mainTeacher:{},assistant:{},classSubjectTeacherList:[],assistantName:""});
    
    useEffect(()=>{
    //   apiGet(Api.moralEdu.classInfo).then((res)=>{
    //     if(res.data.success){
    //        setDataObj(res.data.data);
        
    //     }else{
    //         Alert.alert('提示',res.data.msg);
    //     }
    //   });
    setDataObj(route.params)
    },[]);

    return (
        <View style={{flex:1}}>
        <ScrollView>
            <Text style={[styles.title]}>基本信息</Text>
            <ClassFormItem label="班级号" content={dataObj.className} />
            <ClassFormItem label="班级人数" content={dataObj.stuCount+"人"} />
            <ClassFormItem label="联系电话" content={dataObj.mainTeacher?dataObj.mainTeacher.phone:''} type={'phone'} />
            <ClassFormItem label="班主任助理" content={dataObj.assistantName} />
            <ClassFormItem label="联系电话" content={dataObj.assistant?dataObj.assistant.phone:''} type={'phone'} />

            <Text style={[styles.title]}>任课教师</Text>
            {
              dataObj.classSubjectTeacherList.map((item,index)=>{
                if(item.teacherName){
                    return (<View key={index}><ClassFormItem  label={item.subjectName+'老师'} content={item.teacherName} /></View>)
                }
                })
              
            }

        </ScrollView>
        </View>
    )
}

export default TabClass

const styles = StyleSheet.create({
    title: {
        paddingLeft: 20,
        paddingBottom: 5,
        paddingTop: 5,
        fontSize: 12,
        color: '#909091'
    }
})
