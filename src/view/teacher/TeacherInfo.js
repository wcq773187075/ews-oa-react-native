import {  Alert, Dimensions, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import SpliteLine from '../component/SpliteLine';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { apiGet, apiPost } from '../../request/http'
import Api from '../../request/api/Api'
import TabTeacher from './TabTeacher';
const TabTop = createMaterialTopTabNavigator();

const TeacherInfo = () => {

    const [dataObj,setDataObj]=useState({id:'11',mainTeacher:{},assistant:{},classSubjectTeacherList:[],className:'教师信息'});
    let ref = useRef(dataObj);
  useEffect(() => {
    ref.current = dataObj;
   // console.log('oobbjj',dataObj);
  });
    useEffect(()=>{
    //   apiGet(Api.moralEdu.classInfo).then((res)=>{
    //     if(res.data.success){
         
    //         ref.current=res.data.data;
    //         setDataObj(res.data.data);
    //     }else{
    //         Alert.alert('提示',res.data.msg);
    //     }
    //   });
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
                        <TabTop.Navigator style={{ flex: 1 }} screenOptions={{ tabBarActiveTintColor: '#007EFF',  tabBarScrollEnabled: true, tabBarInactiveTintColor: '#999',
                        tabBarItemStyle: { width: Dimensions.get('window').width * 0.24 } }}>
                            <TabTop.Screen name="基本信息" component={TabTeacher} options={{ title: '基本信息' }} initialParams={dataObj}  />
                            <TabTop.Screen name="积分信息" component={TabTeacher} options={{ title: '积分信息' }} initialParams={{id:ref.current.id}} />
                            <TabTop.Screen name="培训记录" component={TabTeacher} options={{ title: '培训记录' }}  />
                            <TabTop.Screen name="成果记录" component={TabTeacher} options={{ title: '成果记录' }}  />
                            <TabTop.Screen name="职称评定" component={TabTeacher} options={{ title: '职称评定' }}  />
                            <TabTop.Screen name="年度先进" component={TabTeacher} options={{ title: '年度先进' }}  />
                        </TabTop.Navigator>
                    </View>
                </View>
    
            </View>
    
    
        )
    }

}

export default TeacherInfo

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
