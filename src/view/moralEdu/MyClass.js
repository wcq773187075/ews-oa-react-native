import {  Alert, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import SpliteLine from '../component/SpliteLine';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import TabClass from './TabClass';
import TabTimetable from './TabTimetable';
import TabStudent from './TabStudent';
import { apiGet, apiPost } from '../../request/http'
import Api from '../../request/api/Api'
const TabTop = createMaterialTopTabNavigator();

const MyClass = () => {

    const [dataObj,setDataObj]=useState({id:'',mainTeacher:{},assistant:{},classSubjectTeacherList:[]});
    let ref = useRef(dataObj);
  useEffect(() => {
    ref.current = dataObj;
   // console.log('oobbjj',dataObj);
  });
    useEffect(()=>{
      apiGet(Api.moralEdu.classInfo).then((res)=>{
        if(res.data.success){
         
            ref.current=res.data.data;
            setDataObj(res.data.data);
        }else{
            Alert.alert('提示',res.data.msg);
        }
      });
    },[]);
    // useEffect(() => {  
    //     // 在这里手动触发组件的重新渲染  
    //     // 可以使用 setCount 函数来更新状态  
    //     // 也可以直接调用 this.forceUpdate() 方法来强制更新组件  
         
    //   }, [dataObj]); // 将 count 作为依赖数组传入 useEffect 钩子函数  

    if(dataObj.id){
        return (
            // 头部班级名称
            <View style={{ backgroundColor: 'white', flex: 1, justifyContent: 'flex-start', alignContent: 'flex-start' }}>
                <View style={[styles.contains]}>
                    <View style={{ flexDirection: "row", justifyContent: 'center', alignItems: 'center', padding: 10, flex: 1 }}>
                        <Text style={{ fontFamily: "iconfont", color: "#007EFF", fontSize: 26, paddingRight: 10 }} >{'\ue85d'}</Text>
                        <Text style={{ fontSize: 20, color: "#007EFF", fontWeight: 'bold' }}>{dataObj.className}</Text>
                    </View>
                    <SpliteLine></SpliteLine>
                    <View style={[styles.btns]}>
                        <TabTop.Navigator style={{ flex: 1 }} screenOptions={{ tabBarActiveTintColor: '#007EFF', tabBarInactiveTintColor: '#999' }}>
                            <TabTop.Screen name="班级" component={TabClass} options={{ title: '班级' }} initialParams={dataObj}  />
                            <TabTop.Screen name="课表" component={TabTimetable} options={{ title: '课表' }} initialParams={{id:ref.current.id}} />
                            <TabTop.Screen name="学生" component={TabStudent} options={{ title: '学生' }}  />
                        </TabTop.Navigator>
                    </View>
                </View>
    
            </View>
    
    
        )
    }

}

export default MyClass

const styles = StyleSheet.create({
    btns: {
        marginTop: 1,
        flex: 18
    },
    contains: {
        flex: 1
    },
    btm: {
        height: 50,
        backgroundColor: 'blue'
    },
})
